export const getCategoryFromTask = (task) => {
  if (task.category) {
    return task.category;
  }
  
  if (task.tags && Array.isArray(task.tags) && task.tags.length > 0) {
    return task.tags[0];
  }
  
  return "Administrativo";
};