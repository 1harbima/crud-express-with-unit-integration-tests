const getUsersInfo = (users) => {
  if (!Array.isArray(users)) {
    return [];
  }
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    isFavorite: Boolean(user.isFavorite),
  }));
};

const getCustomerStats = (users) => {
  if (!Array.isArray(users)) {
    return {
      totalCustomers: 0,
      favoriteCustomers: 0,
    };
  }
  const totalCustomers = users.length;
  const favoriteCustomers = users.filter((u) => Boolean(u.isFavorite)).length;
  return {
    totalCustomers,
    favoriteCustomers,
  };
};

module.exports = {
  getUsersInfo,
  getCustomerStats,
};
