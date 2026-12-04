const path = require('path');

const SUT = '';

module.exports = {
  rootDir: '..',                     
  testEnvironment: 'node',
  testMatch: ['<rootDir>/unit-jest/__tests__/**/*.test.js'],
  moduleNameMapper: { '^@sut/(.*)$': `<rootDir>/${SUT}$1` },   
  setupFiles: ['<rootDir>/unit-jest/jest.env.js'],             
  setupFilesAfterEnv: ['<rootDir>/unit-jest/jest.setup.js'],   
  transform: {
    '\\.js$': [require.resolve('babel-jest'), { configFile: path.resolve(__dirname, 'babel.config.js') }],
  },
  coverageProvider: 'v8',             
  collectCoverageFrom: [
    `${SUT}backend/controllers/**/*.js`,
    `${SUT}backend/middleware/**/*.js`,
    `${SUT}extension/utils/domain.js`,   
    `${SUT}extension/utils/rules.js`,
  ],
  coverageDirectory: '<rootDir>/unit-jest/coverage',
  coverageThreshold: { global: { statements: 70 } },           
};
