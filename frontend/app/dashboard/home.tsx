import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();
  return (
    <button onClick={() => router.push("/tasklist")}>
      全て見る
    </button>
  );
}