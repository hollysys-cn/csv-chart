# 快速入门：CSV 可视化

## 先决条件

- Node.js >= 18
- pnpm
- VS Code (推荐)

## 设置

1.  **安装依赖**:
    ```bash
    pnpm install
    ```

2.  **数据库设置**:
    ```bash
    cd apps/backend
    npx prisma migrate dev --name init
    ```

3.  **启动开发服务器**:
    ```bash
    # 根目录
    pnpm dev
    ```
    - 前端: http://localhost:5173
    - 后端: http://localhost:3000

## 测试功能

1.  **上传 CSV**:
    - 前往前端页面。
    - 点击“上传 CSV”。
    - 选择一个有效的 CSV 文件（例如 `tests/fixtures/sample.csv`）。
    - 验证文件是否出现在文件列表中。

2.  **可视化**:
    - 点击已上传的文件。
    - 验证数据表预览。
    - 选择 X 和 Y 列。
    - 验证图表渲染。
    - 在柱状图和折线图之间切换。

## 故障排除

- **后端错误: "Prisma Client not initialized"**: 在 `apps/backend` 中运行 `npx prisma generate`。
- **上传错误**: 确保 `apps/backend` 中存在 `uploads/` 目录，或已自动创建。
