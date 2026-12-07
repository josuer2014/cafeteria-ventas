const {test}=require('node:test'),assert=require('node:assert/strict'),{total}=require('../logic');test('calcula venta',()=>assert.equal(total([{qty:2,price:3500},{qty:1,price:4500}]),11500));test('rechaza cantidad inválida',()=>assert.throws(()=>total([{qty:0,price:3500}])));test('rechaza venta vacía',()=>assert.throws(()=>total([])));
test('Error controlado de integración continua', () => {
    assert.strictEqual(1, 2);
});
