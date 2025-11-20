export default function Home() {
  return (
    <div>
      <p>Home page</p>
      <RandomNumber />
    </div>
  );
}

async function RandomNumber() {
  'use cache';
  await new Promise((resolve) => setTimeout(resolve, 2_000));

  return Math.random();
}
