'use strict';

/** Sequelize migration (queryInterface + Sequelize ctor) */
module.exports = {
  async up (queryInterface, Sequelize) {
    const existingColumns = await queryInterface.describeTable('users');
    const changedColumns = {
      id: {
  "type": "Sequelize.INTEGER",
  "primaryKey": true,
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": true,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      email: {
  "type": "Sequelize.STRING",
  "allowNull": false,
  "unique": true,
  "typeDetails": {
    "isUUID": false,
    "isString": true,
    "isText": false,
    "isInteger": false,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      password: {
  "type": "Sequelize.STRING",
  "allowNull": false,
  "typeDetails": {
    "isUUID": false,
    "isString": true,
    "isText": false,
    "isInteger": false,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      createdAt: {
  "type": "Sequelize.DATE",
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": false,
    "isDate": true,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      updatedAt: {
  "type": "Sequelize.DATE",
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": false,
    "isDate": true,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
}
    };

    

    for (const [columnName, columnDef] of Object.entries(changedColumns)) {
      if (!existingColumns[columnName]) {
        await queryInterface.addColumn('users', columnName, columnDef);
      }
    }

    for (const [columnName, columnDef] of Object.entries(changedColumns)) {
      if (existingColumns[columnName]) {
        const existingColumn = existingColumns[columnName];
        if (existingColumn.type !== columnDef.type || 
            existingColumn.allowNull !== columnDef.allowNull ||
            existingColumn.defaultValue !== columnDef.defaultValue) {
          await queryInterface.changeColumn('users', columnName, columnDef);
        }
      }
    }
  },

  async down (queryInterface, Sequelize) {
    const existingColumns = await queryInterface.describeTable('users');
    const changedColumns = {
      id: {
  "type": "Sequelize.INTEGER",
  "primaryKey": true,
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": true,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      email: {
  "type": "Sequelize.STRING",
  "allowNull": false,
  "unique": true,
  "typeDetails": {
    "isUUID": false,
    "isString": true,
    "isText": false,
    "isInteger": false,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      password: {
  "type": "Sequelize.STRING",
  "allowNull": false,
  "typeDetails": {
    "isUUID": false,
    "isString": true,
    "isText": false,
    "isInteger": false,
    "isDate": false,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      createdAt: {
  "type": "Sequelize.DATE",
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": false,
    "isDate": true,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
},
      updatedAt: {
  "type": "Sequelize.DATE",
  "typeDetails": {
    "isUUID": false,
    "isString": false,
    "isText": false,
    "isInteger": false,
    "isDate": true,
    "isBoolean": false,
    "isJSON": false,
    "isEnum": false,
    "enumValues": null
  }
}
    };

    

    for (const columnName of Object.keys(changedColumns)) {
      if (!existingColumns[columnName]) {
        await queryInterface.removeColumn('users', columnName);
      }
    }
  }
};
