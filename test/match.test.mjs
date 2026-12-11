// Run with: node --test test/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/score.js';

const { words, queryWords, exactMatch } = globalThis.Starweight.score;

let n = 0;
const item = (text, extra = {}) => ({ text, order: 1000 + ++n, sponsored: false, ...extra });

test('words drops case, accents and apostrophes', () => {
  assert.deepEqual(words('Israel’s Lobby: Café WH-1000XM5'), ['israels', 'lobby', 'cafe', 'wh', '1000xm5']);
});

test('queryWords drops filler like "book" and "by"', () => {
  assert.deepEqual(queryWords("Eli Clifton book Israel's Lobby"), ['eli', 'clifton', 'israels', 'lobby']);
  assert.deepEqual(queryWords('the book'), []);
});

test('a title search keeps the exact match even with few ratings', () => {
  n = 0;
  const target = item("Israel's Lobby Hardcover by Eli Clifton");
  const items = [
    target,
    item('The Israel Lobby and U.S. Foreign Policy by John J. Mearsheimer and Stephen M. Walt'),
    item('Lobbying for Israel: a history'),
    item('A Book About Washington Lobbyists'),
  ];
  assert.equal(exactMatch(items, queryWords("Israel's Lobby")), target);
  assert.equal(exactMatch(items, queryWords("Eli Clifton book Israel's Lobby")), target);
  assert.equal(exactMatch(items, queryWords('israels lobby')), target);
});

test('no pin when Amazon put something else first', () => {
  n = 0;
  const items = [item('The Israel Lobby by Mearsheimer'), item("Israel's Lobby by Eli Clifton")];
  assert.equal(exactMatch(items, queryWords("Israel's Lobby")), null);
});

test('sponsored results before it are skipped', () => {
  n = 0;
  const target = item("Israel's Lobby by Eli Clifton");
  const items = [item('Some Other Book, sponsored', { sponsored: true }), target, item('The Israel Lobby')];
  assert.equal(exactMatch(items, queryWords("Israel's Lobby")), target);
});

test('generic searches are not pinned', () => {
  n = 0;
  const items = Array.from({ length: 10 }, (_, i) => item(`Brand ${i} Cordless Phone, 2 Handsets`));
  assert.equal(exactMatch(items, queryWords('cordless phone')), null);
  assert.equal(exactMatch(items, queryWords('')), null);
});

test('card text keeps a label from running into the title', async () => {
  globalThis.document ??= {}; // parse.js only touches the DOM when called
  await import('../src/parse.js');
  const { readText } = globalThis.Starweight.parse;
  const text = (t) => ({ nodeType: 3, nodeValue: t });
  const el = (name, ...childNodes) => ({ nodeType: 1, nodeName: name, childNodes });
  const card = el('DIV',
    el('SPAN', text('Best Seller')),
    el('SCRIPT', text('{"keywords":"living the beatles legend"}')),
    el('H2', el('SPAN', text('Living the Beatles Legend'))),
    el('DIV', text('by '), el('A', text('Kenneth Womack'))));
  assert.equal(readText(card), 'Best Seller Living the Beatles Legend by Kenneth Womack');
  n = 0;
  const target = item(readText(card));
  assert.equal(exactMatch([target, item('Other Beatles book')], queryWords('living the beatles legend by kenneth womack')), target);
});
