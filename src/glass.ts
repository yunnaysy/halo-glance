import {
  waitForEvenAppBridge,
  TextContainerProperty,
  TextContainerUpgrade,
  CreateStartUpPageContainer,
  OsEventTypeList,
} from "@evenrealities/even_hub_sdk";
import {
  actionBar,
  createState,
  reduce,
  screenText,
  type GlanceState,
} from "./data";

const ID = {
  body: 1,
  left: 2,
  mid: 3,
  right: 4,
} as const;

export async function startGlassApp(): Promise<void> {
  const bridge = await waitForEvenAppBridge();
  let state = createState();

  const body = new TextContainerProperty({
    xPosition: 0,
    yPosition: 0,
    width: 576,
    height: 232,
    borderWidth: 0,
    borderColor: 5,
    paddingLength: 6,
    containerID: ID.body,
    containerName: "body",
    content: screenText(state),
    isEventCapture: 1,
  });

  const [left, mid, right] = actionBar(state).map((label, index) => {
    const id = [ID.left, ID.mid, ID.right][index];
    return new TextContainerProperty({
      xPosition: 8 + index * 190,
      yPosition: 236,
      width: 180,
      height: 48,
      borderWidth: 1,
      borderColor: 5,
      paddingLength: 4,
      containerID: id,
      containerName: ["left", "mid", "right"][index],
      content: center(label),
      isEventCapture: 1,
    });
  });

  const result = await bridge.createStartUpPageContainer(
    new CreateStartUpPageContainer({
      containerTotalNum: 4,
      textObject: [body, left, mid, right],
    }),
  );
  if (result !== 0) {
    console.error("createStartUpPageContainer failed", result);
  }

  const paint = (next: GlanceState) => {
    state = next;
    const labels = actionBar(state);
    bridge.textContainerUpgrade(
      new TextContainerUpgrade({
        containerID: ID.body,
        containerName: "body",
        content: screenText(state),
      }),
    );
    (
      [
        [ID.left, "left", labels[0]],
        [ID.mid, "mid", labels[1]],
        [ID.right, "right", labels[2]],
      ] as const
    ).forEach(([id, name, label]) => {
      bridge.textContainerUpgrade(
        new TextContainerUpgrade({
          containerID: id,
          containerName: name,
          content: center(label),
        }),
      );
    });
  };

  bridge.onEvenHubEvent((event) => {
    const textEvent = event.textEvent;
    if (!textEvent) return;
    const type = textEvent.eventType;

    if (textEvent.containerID === ID.body && type === OsEventTypeList.DOUBLE_CLICK_EVENT) {
      // Mode 1 shows the system exit-confirmation dialog, required on the root page.
      bridge.shutDownPageContainer(1);
      return;
    }

    const isClick = type === OsEventTypeList.CLICK_EVENT || type === undefined;
    if (!isClick) return;

    if (textEvent.containerID === ID.left) paint(reduce(state, "left"));
    else if (textEvent.containerID === ID.mid || textEvent.containerID === ID.body) {
      paint(reduce(state, "mid"));
    } else if (textEvent.containerID === ID.right) paint(reduce(state, "right"));
  });
}

function center(label: string): string {
  if (!label) return "";
  const pad = Math.max(0, Math.floor((18 - label.length) / 2));
  return `${" ".repeat(pad)}${label}`;
}
