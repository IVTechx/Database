const { client } = require('../config/redis');

const POST_IDS_KEY = 'posts:index';
const POST_COUNTER_KEY = 'posts:counter';

const samplePosts = [
  {
    title: 'Inventory Tips for Small Shops',
    content: 'Track fast-moving products weekly and reorder before stock falls below demand.',
    author: 'Nina Patel',
  },
  {
    title: 'Back-to-School Sale Announced',
    content: 'Students receive a 15% discount on selected stationery and electronics this month.',
    author: 'Carlos Rivera',
  },
  {
    title: 'New Store Pickup Hours',
    content: 'Pickup orders are now available from 9 AM to 7 PM on weekdays.',
    author: 'Emma Chen',
  },
];

const getNextId = async () => client.incr(POST_COUNTER_KEY);

const createPost = async ({ title, content, author }) => {
  const id = await getNextId();
  const key = `post:${id}`;
  await client.hset(key, {
    id: id.toString(),
    title,
    content,
    author,
    createdAt: new Date().toISOString(),
  });
  await client.sadd(POST_IDS_KEY, id.toString());
  return await client.hgetall(key);
};

const createSamplePosts = async () => {
  const posts = [];
  for (const post of samplePosts) {
    posts.push(await createPost(post));
  }
  return posts;
};

const getAllPosts = async () => {
  const ids = await client.smembers(POST_IDS_KEY);
  const posts = [];
  for (const id of ids) {
    const post = await getPostById(id);
    if (post) posts.push(post);
  }
  posts.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  return posts;
};

const getPostById = async (id) => {
  const key = `post:${id}`;
  const post = await client.hgetall(key);
  return Object.keys(post).length ? post : null;
};

const updatePost = async (id, updates) => {
  const key = `post:${id}`;
  const exists = await client.exists(key);
  if (!exists) return null;
  await client.hset(key, updates);
  return await client.hgetall(key);
};

const deletePost = async (id) => {
  const key = `post:${id}`;
  const deleted = await client.del(key);
  if (deleted > 0) await client.srem(POST_IDS_KEY, id.toString());
  return deleted > 0;
};

module.exports = { createSamplePosts, createPost, getAllPosts, getPostById, updatePost, deletePost };
