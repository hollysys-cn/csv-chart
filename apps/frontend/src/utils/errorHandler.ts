import { ElMessage } from 'element-plus';

export const handleError = (error: any, defaultMessage: string = 'An error occurred') => {
  console.error(error);
  const message = error.response?.data?.message || error.message || defaultMessage;
  ElMessage.error(message);
};
