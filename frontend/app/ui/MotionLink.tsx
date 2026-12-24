"use client";

import Link from "next/link";
import { motion } from "motion/react";

// Next.js の Link に motion のアニメーション機能を付けたコンポーネント
// motion/react はクライアントでしか動かないため、"use client" のファイルに分けている
const MotionLink = motion.create(Link);

export default MotionLink;
