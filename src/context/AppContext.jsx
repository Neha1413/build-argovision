import React, { createContext, useContext, useState } from 'react';
import { notificationsList, fieldsData } from '../data/mockData';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(notificationsList);
  const [fields, setFields] = useState(fieldsData);
  const [selectedFieldId, setSelectedFieldId] = useState('ALL');
  const [language, setLanguage] = useState('EN');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read.");
  };

  const clearNotifications = () => {
    setNotifications([]);
    toast.success("Cleared notification list.");
  };

  const addField = (newField) => {
    const fieldObj = {
      id: `FLD-${100 + fields.length + 1}`,
      healthScore: 90,
      status: 'Healthy',
      moisturePercent: 65,
      tempCelsius: 24,
      nitrogenLevel: 140,
      phosphorusLevel: 45,
      potassiumLevel: 200,
      phLevel: 6.5,
      lastIrrigated: 'Just now',
      sensorCount: 12,
      sensorStatus: 'Online',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      ...newField,
    };
    setFields((prev) => [fieldObj, ...prev]);
    toast.success(`Field "${fieldObj.name}" added successfully!`);
  };

  const deleteField = (id) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
    toast.success("Field removed from system.");
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        notifications,
        unreadNotificationsCount,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        fields,
        addField,
        deleteField,
        selectedFieldId,
        setSelectedFieldId,
        language,
        setLanguage,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
