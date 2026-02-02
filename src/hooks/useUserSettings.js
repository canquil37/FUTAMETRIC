import { useState, useEffect } from 'react';
import { supabaseServices } from '@/services/supabaseServices';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/SupabaseAuthContext';

export const useUserSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const { changeTheme } = useTheme();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const fetchSettings = async () => {
      // Don't attempt fetch until auth is resolved and we have a user
      if (authLoading) return;
      
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const data = await supabaseServices.getUserSettings();
        if (data) {
          setSettings(data);
          if (data.theme) {
            changeTheme(data.theme);
          }
        }
      } catch (error) {
        console.error("Failed to load user settings", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [changeTheme, user, authLoading]);

  const updateSettings = async (updates) => {
    if (!user) return;
    try {
      const updated = await supabaseServices.updateUserSettings(updates);
      setSettings(updated);
      if (updates.theme) {
        changeTheme(updates.theme);
      }
      return updated;
    } catch (error) {
      console.error("Failed to update settings", error);
      throw error;
    }
  };

  return { settings, loading, updateSettings };
};