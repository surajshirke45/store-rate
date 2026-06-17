export const buildQuery = (query = {}, allowedSort = ["created_at"], defaultSort = "created_at") => {
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 10);
  const offset = (page - 1) * limit;
  const sortBy = allowedSort.includes(query.sortBy) ? query.sortBy : defaultSort;
  const ascending = (query.sortOrder || "desc") === "asc";
  return { page, limit, offset, sortBy, ascending, search: (query.search || "").trim() };
};
