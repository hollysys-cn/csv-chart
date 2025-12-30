# 数据模型：CSV 可视化

## 实体关系图

```mermaid
erDiagram
    File {
        String id PK "UUID"
        String originalName
        String storagePath
        String mimeType
        Int size
        DateTime createdAt
    }
```

## 模式定义 (Prisma)

```prisma
model File {
  id           String   @id @default(uuid())
  originalName String
  storagePath  String
  mimeType     String
  size         Int
  createdAt    DateTime @default(now())
}
```

## TypeScript 接口

### FileMetadata (文件元数据)
```typescript
export interface FileMetadata {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
}
```

### ChartConfig (图表配置 - 仅客户端)
```typescript
export interface ChartConfig {
  xAxisColumn: string;
  yAxisColumn: string;
  chartType: 'bar' | 'line';
}
```
