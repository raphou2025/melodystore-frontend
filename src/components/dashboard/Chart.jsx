import { motion } from "framer-motion";

const Chart = ({ data = [] }) => {
  const safeData = data.length
    ? data
    : [
        { label: "Jan", value: 42 },
        { label: "Feb", value: 58 },
        { label: "Mar", value: 49 },
        { label: "Apr", value: 71 },
        { label: "May", value: 66 },
        { label: "Jun", value: 89 },
      ];

  const hasValues = safeData.some((item) => Number(item.value) > 0);
  const maxValue = Math.max(...safeData.map((item) => Number(item.value)), 1);

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Performance
          </p>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
            Sales Overview
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold dark:bg-green-900/20 dark:text-green-400">
          +12.5%
        </span>
      </div>

      <div className="flex items-end gap-3 h-52">
        {safeData.map((item, index) => {
          const value = Number(item.value) || 0;
          const height = hasValues ? (value / maxValue) * 100 : 8;

          return (
            <div
              key={item.label || index}
              className="flex h-full flex-1 flex-col items-center justify-end gap-3"
            >
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: `${height}%`, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="w-full rounded-t-2xl bg-gradient-to-t from-primary via-blue-500 to-secondary shadow-lg shadow-primary/20"
              />
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
      {!hasValues && (
        <p className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
          No sales data recorded yet.
        </p>
      )}
    </div>
  );
};

export default Chart;
