import Link from "next/link";
import { APP, GITHUB } from "@/lib/content";
import { BLOB, type HomeText } from "@/lib/home";

const text: HomeText = {
  h1: ["智能，", "不受运行时", "束缚。"],
  lede: <>Capsoryn 把 AI 智能体的工作状态保存在可迁移的执行容器里。随时保存进度、更换模型、迁移到另一台机器，然后接着做，不必从头再来。</>,
  run: "运行第一个智能体",
  tryIt: "在浏览器中试用",
  scenes: [
  {
    scene: "kill",
    title: "终止它。它会回来。",
    text: "每一步结束时都会保存检查点。哪怕中途断电，也只会回滚没做完的那一步，然后重新执行。之前的工作一点不丢。",
    cmd: ["kill -9 <pid>", "capsoryn resume demo"],
  },
  {
    scene: "switch",
    title: "换掉模型。保住工作。",
    text: "任务、文件和对话都留在原处，只是下一次调用交给另一个模型。",
    cmd: ["capsoryn switch demo --model gigachat/GigaChat-2-Pro", "capsoryn resume demo"],
  },
  {
    scene: "move",
    title: "像文件一样搬走。",
    text: "把整个智能体打包成一个文件，换个地方继续。导入时逐字节校验；导出时，凡是看起来像密钥的内容都会被拒绝。",
    cmd: ["capsoryn export demo -o demo.capsule", "capsoryn import demo.capsule"],
  },
  {
    scene: "fork",
    title: "分出几条路。留下赢家。",
    text: "让三个模型从完全相同的状态出发，比较各自的结果，再采用通过检查的那个分支。",
    cmd: ["capsoryn fork demo --from cp-0003 --models a,b,c --run", "capsoryn compare demo", "capsoryn promote demo demo.b2"],
  },
  {
    scene: "prove",
    title: "证明记录未被改动。",
    text: "每个事件都用哈希与前一个相连，改动任何一个，链条就会断开。把根哈希写到 Robinhood Chain 上，连整份重写的日志也瞒不过去。",
    cmd: ["capsoryn verify demo", "capsoryn anchor demo --network rh-mainnet"],
  },
  ],
  replay: {
    title: "看一个模型接手​另一个模型的工作",
    text: <>这是真实录制，不是演示稿。GigaChat-2-Max 写好代码，GigaChat-2-Pro 接手同一个胶囊，运行测试并完成任务。录制于 2026 年 12 月 18 日，较长的等待已缩短。</>,
  },
  dashboard: {
    title: "看它崩溃，再看它恢复",
    text: <><a href={`${GITHUB}/capsoryn-web`}>控制台</a>运行在你自己的电脑上，实时跟踪你的智能体。你也可以<a href={`${APP}/?lang=zh`}>在线使用</a>：用邮箱或钱包登录，每天用 GigaChat 运行几个小型智能体。视频中，一次运行在中途被强制终止，然后从最后一个检查点恢复，直到写完文件。画面是真实的控制台（英文界面），使用脚本测试模型，只剪辑了时间并加上了鼠标指针。</>,
    label: "控制台录屏：智能体正在运行，被强制终止，显示为已中断，随后恢复、通过检查，并显示写好的文件。",
  },
  folder: {
    title: "整个智能体​就是一个文件夹",
    text: <>没有任何东西藏在进程、厂商的会话或数据库里。你可以复制它、备份它，打开下面的任何文件。格式是一份<Link href="/zh/spec/">开放规范</Link>，其他运行时也能接着运行同一个胶囊。</>,
  },
  api: {
    title: "用你自己的代码​运行智能体",
    text: <><code>capsoryn serve</code> 会在你的电脑上启动一个 API。用任何语言都可以创建智能体、启动它、实时跟踪每一步，还可以暂停、分叉或校验。</>,
    guide: "阅读 API 指南",
    where: "在你的电脑上",
    goal: "添加一个解析 ISO 日期的函数，并写好测试。",
  },
  measured: {
    title: "实测结果，失败也算在内",
    text: <>测试于 2026 年 12 月 17 日和 18 日进行。原始数据在代码仓库里，<Link href="/zh/docs/smoke/">完整报告</Link>列出了失败的项目。</>,
    trials: "100 次试验：98 次恢复，2 次在终止前已完成",
    tallies: ["Max 转 Pro", "仅 Max", "仅 Pro"],
    items: [
      {
        chart: "trials",
        n: "98 / 98",
        what: "次崩溃的运行全部恢复",
        note: "我们在 Docker 沙箱里随机时刻终止了 100 次运行。其中 2 次当时已经完成，其余全部恢复、做完并通过校验。",
        link: ["崩溃试验数据", `${BLOB}/bench/results/2026-12-17-recovery-docker/trials.csv`],
      },
      {
        chart: "tallies",
        n: "7 / 10",
        what: "个编程任务在中途换模型后通过",
        note: "前两步由 GigaChat-2-Max 完成，之后交给 GigaChat-2-Pro。单独运行时，Max 通过 6 个，Pro 通过 4 个。每项只运行一次，差异可能只是偶然。",
        link: ["换模型测试", "/zh/docs/bench/"],
      },
      {
        n: "42 秒",
        what: "跑完快速上手的全部命令，包括安装",
        note: "在全新的容器里按顺序粘贴执行。",
        link: ["快速上手", "/zh/docs/quickstart/"],
      },
      {
        n: "24,609 gas",
        what: "在 Robinhood Chain 主网写入一张凭证",
        note: "约 0.0000005 ETH。",
        link: ["查看交易", "https://robinhoodchain.blockscout.com/tx/0x3ece930983d8590086db2ce37687c91a28627e5f85452826af1dfca18955f5d7"],
      },
    ],
  },
  limits: {
    title: "它做不到什么",
    text: <>在依赖它之前，请先阅读<Link href="/zh/docs/limits/">全部限制</Link>和<Link href="/zh/docs/security/">安全模型</Link>。</>,
    items: [
      ["换模型转移的是工作，不是思路。", "新模型会读到上一个模型做过的一切，然后自己做决定。"],
      ["凭证证明的是记录，不是结果。", "它说明日志没有被改动，不说明智能体写的代码是对的。"],
      ["一次崩溃的代价是一步。", "进行中的那一步会重新执行，对应的模型调用要付两次费。"],
      ["沙箱没有网络。", "任务需要的软件包必须事先装在镜像里。"],
    ],
  },
  start: {
    title: "现在就开始，​不需要 API 密钥。",
    text: "第一次运行使用脚本模型：免费，而且每次结果相同。你需要 Python 3.11 或更高版本、git 和 Docker。",
    terminal: "终端",
    quickstart: "快速上手",
  },
};

export default text;
