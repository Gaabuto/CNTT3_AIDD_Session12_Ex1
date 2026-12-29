// Bản nháp D của Hà: test Task 1 (foldText), viết trước khi có src/utils/text.js.
// Gọi thẳng foldText: cleanTitle đã có sẵn, test nó thì xanh ngay và không nói gì về foldText.
const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: bỏ khoảng trắng thừa ở đầu, cuối, giữa (tiêu chí 5)', () => {
  assert.equal(foldText('  đăng   nhập '), 'dang nhap');
});

test('foldText: chỉ có khoảng trắng thì coi là rỗng (tiêu chí 6)', () => {
  assert.equal(foldText('   '), '');
});
