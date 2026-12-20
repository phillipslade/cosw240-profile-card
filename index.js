(function (blocks, element, blockEditor, components) {
  const el = element.createElement;
  const RichText = blockEditor.RichText;
  const MediaUpload = blockEditor.MediaUpload;
  const Button = components.Button;

  blocks.registerBlockType("cosw240/profile-card", {
    title: "Profile Card",
    icon: "id-alt",
    category: "widgets",

    attributes: {
      name: { type: "string", default: "" },
      title: { type: "string", default: "" },
      biography: { type: "string", default: "" },
      imageUrl: { type: "string", default: "" },
      imageId: { type: "number", default: 0 },
    },

    edit: function (props) {
      const a = props.attributes;

      return el(
        "div",
        { className: "profile-card" },
        el(MediaUpload, {
          onSelect: function (media) {
            props.setAttributes({
              imageUrl: media.url,
              imageId: media.id,
            });
          },
          allowedTypes: ["image"],
          value: a.imageId,
          render: function (upload) {
            return el(
              Button,
              {
                onClick: upload.open,
                variant: "secondary",
              },
              a.imageUrl ? "Change Photo" : "Upload Photo",
            );
          },
        }),

        a.imageUrl &&
          el("img", {
            src: a.imageUrl,
            alt: a.name,
          }),

        el(RichText, {
          tagName: "h2",
          value: a.name,
          placeholder: "Enter name...",
          onChange: function (value) {
            props.setAttributes({ name: value });
          },
        }),

        el(RichText, {
          tagName: "h3",
          value: a.title,
          placeholder: "Enter professional title...",
          onChange: function (value) {
            props.setAttributes({ title: value });
          },
        }),

        el(RichText, {
          tagName: "p",
          value: a.biography,
          placeholder: "Write a short biography...",
          onChange: function (value) {
            props.setAttributes({ biography: value });
          },
        }),
      );
    },

    save: function (props) {
      const a = props.attributes;

      return el(
        "div",
        { className: "profile-card" },
        a.imageUrl &&
          el("img", {
            src: a.imageUrl,
            alt: a.name,
          }),
        el(RichText.Content, {
          tagName: "h2",
          value: a.name,
        }),
        el(RichText.Content, {
          tagName: "h3",
          value: a.title,
        }),
        el(RichText.Content, {
          tagName: "p",
          value: a.biography,
        }),
      );
    },
  });
})(
  window.wp.blocks,
  window.wp.element,
  window.wp.blockEditor,
  window.wp.components,
);
