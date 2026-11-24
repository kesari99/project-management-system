'use strict';

/** Sequelize migration (queryInterface + Sequelize ctor) */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('user_sessions', {
      sid: {
  "type": "Sequelize.STRING",
  "allowNull": false,
  "primaryKey": true
},
      sess: {
  "type": "Sequelize.JSON",
  "allowNull": false
},
      expire: {
  "type": "Sequelize.DATE",
  "allowNull": false
}
    });

    
  },

  async down (queryInterface, Sequelize) {
    
    
    await queryInterface.dropTable('user_sessions');
  }
};
