import '@shopify/ui-extensions/preact';
import {render} from "preact";

export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  return (
  <s-image
    src="https://cdn.shopify.com/s/files/1/0964/5985/0010/files/Artboard.png?v=1762181124"
    inlineSize="fill"
    alt="Reviews"
    aspectRatio="9/1"
  />
  );
}