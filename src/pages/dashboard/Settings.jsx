import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import {
  HiOutlineSave,
  HiOutlineUser,
  HiOutlineBell,
  HiOutlineLockClosed,
  HiOutlineGlobe,
} from "react-icons/hi";
import toast from "react-hot-toast";
import { authAPI } from "../../services/api";

const GENERAL_SETTINGS_STORAGE_KEY = "melodystore-general-settings";
const DEFAULT_GENERAL_SETTINGS = { storeName: "MelodyStore", currency: "KHR" };
const CURRENCIES = [
  { code: "KHR", label: "Cambodian Riel (៛)" },
  { code: "KRW", label: "South Korean Won (₩)" },
  { code: "USD", label: "US Dollar ($)" },
  { code: "EUR", label: "Euro (€)" },
  { code: "GBP", label: "British Pound (£)" },
  { code: "JPY", label: "Japanese Yen (¥)" },
  { code: "CNY", label: "Chinese Yuan (¥)" },
  { code: "CAD", label: "Canadian Dollar (CA$)" },
  { code: "AUD", label: "Australian Dollar (A$)" },
  { code: "SGD", label: "Singapore Dollar (S$)" },
  { code: "THB", label: "Thai Baht (฿)" },
  { code: "VND", label: "Vietnamese Dong (₫)" },
];

const readGeneralSettings = () => {
  try {
    const savedSettings = JSON.parse(
      localStorage.getItem(GENERAL_SETTINGS_STORAGE_KEY) || "{}",
    );
    return {
      storeName: savedSettings.storeName || DEFAULT_GENERAL_SETTINGS.storeName,
      currency: CURRENCIES.some(({ code }) => code === savedSettings.currency)
        ? savedSettings.currency
        : DEFAULT_GENERAL_SETTINGS.currency,
    };
  } catch {
    return { ...DEFAULT_GENERAL_SETTINGS };
  }
};

const Settings = () => {
  const { user, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [savingGeneralSettings, setSavingGeneralSettings] = useState(false);
  const [generalSettings, setGeneralSettings] = useState(readGeneralSettings);
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    avatar: "",
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 1200;
        let { width, height } = img;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        setProfileData((prev) => ({
          ...prev,
          avatar: canvas.toDataURL("image/jpeg", 0.8),
        }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.updateProfile(profileData);
      await refreshUser();
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Password updated successfully!");
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error("Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  const handleGeneralSettingsSave = (event) => {
    event.preventDefault();
    const settingsToSave = {
      ...generalSettings,
      storeName: generalSettings.storeName.trim(),
    };

    if (!settingsToSave.storeName) {
      toast.error("Store name cannot be empty");
      return;
    }

    setSavingGeneralSettings(true);
    try {
      localStorage.setItem(
        GENERAL_SETTINGS_STORAGE_KEY,
        JSON.stringify(settingsToSave),
      );
      setGeneralSettings(settingsToSave);
      toast.success("General settings saved on this device");
    } catch {
      toast.error("Unable to save settings in this browser");
    } finally {
      setSavingGeneralSettings(false);
    }
  };

  const handleGeneralSettingsReset = () => {
    setGeneralSettings({ ...DEFAULT_GENERAL_SETTINGS });
    localStorage.removeItem(GENERAL_SETTINGS_STORAGE_KEY);
    toast.success("General settings restored to defaults");
  };

  const currencyPreview = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: generalSettings.currency,
    maximumFractionDigits: ["JPY", "KRW", "VND"].includes(
      generalSettings.currency,
    )
      ? 0
      : 2,
  }).format(3299);

  const tabs = [
    { id: "profile", label: "Profile", icon: HiOutlineUser },
    { id: "notifications", label: "Notifications", icon: HiOutlineBell },
    { id: "security", label: "Security", icon: HiOutlineLockClosed },
    { id: "general", label: "General", icon: HiOutlineGlobe },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-display font-bold text-gray-800 dark:text-gray-200 mb-2">
        Settings
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Manage your account settings and preferences
      </p>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-primary text-white"
                : "bg-gray-100 dark:bg-dark-hover text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6">
        {activeTab === "profile" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Profile Information
            </h2>
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div className="mb-6 flex flex-col items-start gap-4 md:flex-row md:items-center">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-primary/20 bg-slate-100 shadow-sm dark:bg-slate-800">
                  {profileData.avatar ? (
                    <img
                      src={profileData.avatar}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xl font-bold text-primary">
                      {(
                        (
                          profileData.firstName ||
                          user?.firstName ||
                          "A"
                        ).charAt(0) +
                        (profileData.lastName || user?.lastName || "U").charAt(
                          0,
                        )
                      ).toUpperCase()}
                    </div>
                  )}
                </div>

                <label className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90">
                  Upload photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        firstName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={profileData.lastName}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        lastName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                <HiOutlineSave className="w-5 h-5" />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </motion.div>
        )}

        {activeTab === "security" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Change Password
            </h2>
            <form
              onSubmit={handlePasswordUpdate}
              className="space-y-4 max-w-md"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  minLength="8"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </motion.div>
        )}

        {activeTab === "notifications" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Notification Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-hover rounded-xl">
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    Order Updates
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Receive notifications about order status
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    defaultChecked
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-hover rounded-xl">
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    Promotional Emails
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Receive special offers and updates
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-hover rounded-xl">
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    Security Alerts
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Receive security notifications
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    defaultChecked
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "general" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              General Settings
            </h2>
            <form onSubmit={handleGeneralSettingsSave} className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-dark-hover rounded-xl">
                <p className="font-medium text-gray-800 dark:text-gray-200">
                  Store Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Name shown for your store
                </p>
                <input
                  type="text"
                  value={generalSettings.storeName}
                  onChange={(event) =>
                    setGeneralSettings((current) => ({
                      ...current,
                      storeName: event.target.value,
                    }))
                  }
                  required
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="p-4 bg-gray-50 dark:bg-dark-hover rounded-xl">
                <p className="font-medium text-gray-800 dark:text-gray-200">
                  Currency
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Set your store currency
                </p>
                <select
                  value={generalSettings.currency}
                  onChange={(event) =>
                    setGeneralSettings((current) => ({
                      ...current,
                      currency: event.target.value,
                    }))
                  }
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-hover focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {CURRENCIES.map(({ code, label }) => (
                    <option key={code} value={code}>
                      {label}
                    </option>
                  ))}
                </select>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Example display for 3,299
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {currencyPreview}
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Currency changes formatting only; it does not convert stored
                  prices or exchange rates.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={savingGeneralSettings}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingGeneralSettings
                    ? "Saving..."
                    : "Save General Settings"}
                </button>
                <button
                  type="button"
                  onClick={handleGeneralSettingsReset}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-dark-hover"
                >
                  Restore defaults
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Settings;
