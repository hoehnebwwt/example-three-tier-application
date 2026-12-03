exports.up = (pgm) => {
  pgm.addColumn('tasks', {
    category: { type: 'varchar(100)', notNull: false, default: null },
  });
};

exports.down = (pgm) => {
  pgm.dropColumn('tasks', 'category');
};
