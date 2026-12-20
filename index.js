wp.blocks.registerBlockType("cosw240/profile-card", {
  edit: function () {
    return wp.element.createElement("p", {}, "Profile Card Block — edit mode");
  },

  save: function () {
    return wp.element.createElement("p", {}, "Profile Card Block");
  },
});
