function normalizePlans(tableData) {
  if (!tableData) return [];

  return tableData.plans.map((planName, planIndex) => {
    const features = {};

    tableData.attributes.forEach((attr) => {
      features[attr] = tableData.data[attr]?.[planIndex] ?? "";
    });

    return {
      id: planName.toLowerCase().replace(/\s+/g, "_"),
      name: planName,
      price: Number(tableData.price[planIndex]),
      features,
    };
  });
}
