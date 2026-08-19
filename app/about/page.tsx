import type { Metadata } from "next";
import AboutTarot from "./about-tarot";

export const metadata: Metadata = {
  title: "关于塔罗｜月隐塔罗",
  description:
    "用通俗的方式了解塔罗牌的历史、78 张牌的结构、解读方式、常见疑问与理性使用边界。"
};

export default function AboutPage() {
  return <AboutTarot />;
}
