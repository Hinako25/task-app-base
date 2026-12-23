"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import TaskForm from "../dashboard/tasklist/tasklistDetails/form";

export default function headerPage() {

  const [isOpen,setOpen] = useState(false);

  return(
      <header>
        <div>
            <motion.link
                href="/dashboard/"
                className="text-blue-400 text-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
             >
               トップページ
            </motion.link>
            <motion.link
                href="/dashboard/tasklist"
                className="text-blue-400 text-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
             >
               タスク一覧
            </motion.link>
        </div>
        {/* 新規タスクボタン */}
        <div>
           <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
          >
           新規タスク＋
          </motion.button>

          {/* データの表示 */}
          <AnimatePresence>
            {isOpen && (
              <motion.div layoutId={`card-${isOpen}`}>
                <TaskForm />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
  );
}
