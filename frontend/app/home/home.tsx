import { useRouter } from "next/router";
import { motion } from 'motion/react';

export default function Home() {
  const router = useRouter();
  return (
    <motion.button onClick={() => router.push("/tasklist")}>
      全て見る
    </motion.button>
  );
}