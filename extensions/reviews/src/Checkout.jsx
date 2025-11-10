import '@shopify/ui-extensions/preact';
import {render} from "preact";

export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  const {review_1_author: r1_heading, review_2_author: r2_heading, review_3_author: r3_heading} = shopify.settings.value;
  const defaultName = 'Shelby B';
  const review_1_author = r1_heading ?? defaultName;
  const review_2_author = r2_heading ?? defaultName;
  const review_3_author = r3_heading ?? defaultName;


  const {review_1_text: r1_text, review_2_text: r2_text, review_3_text: r3_text} = shopify.settings.value;

  const simpleText = '"I’ve been using these for a month now and noticed improved energy, smoother digestion, better skin, and a stronger immune response."';

  const review_1_text = r1_text ?? simpleText;
  const review_2_text = r2_text ?? simpleText;
  const review_3_text = r3_text ?? simpleText;

  return (
  <s-stack direction="block" gap='small'>
    <s-box
      background="subdued"
      borderRadius="base"
      borderWidth="base"
      padding="base">
        <s-box paddingBlockEnd="base">
          <s-text type="small" color="subdued">{review_1_text}
          </s-text>
        </s-box>
        <s-heading>- {review_1_author}</s-heading>
        <s-stack direction="inline" maxInlineSize='100px'>
            <s-image
              src="https://cdn.shopify.com/s/files/1/0964/5985/0010/files/stars-removebg-preview.png?v=1762185875"
              alt="Reviews" inlineSize="auto"
            />
        </s-stack>
    </s-box>
    <s-box
      background="subdued"
      borderRadius="base"
      borderWidth="base"
      padding="base">
        <s-box paddingBlockEnd="base">
          <s-text type="small" color="subdued">{review_2_text}</s-text>
        </s-box>
        <s-heading>- {review_2_author}</s-heading>
        <s-stack direction="inline" maxInlineSize='100px'>
            <s-image
              src="https://cdn.shopify.com/s/files/1/0964/5985/0010/files/stars-removebg-preview.png?v=1762185875"
              alt="Reviews" inlineSize="auto"
            />
        </s-stack>
    </s-box>
    <s-box
      background="subdued"
      borderRadius="base"
      borderWidth="base"
      padding="base">
        <s-box paddingBlockEnd="base">
          <s-text type="small" color="subdued">{review_3_text}</s-text>
        </s-box>
        <s-heading>- {review_3_author}</s-heading>
        <s-stack direction="inline" maxInlineSize='100px'>
            <s-image
              src="https://cdn.shopify.com/s/files/1/0964/5985/0010/files/stars-removebg-preview.png?v=1762185875"
              alt="Reviews" inlineSize="auto"
            />
        </s-stack>
    </s-box>
  </s-stack>
  );
}