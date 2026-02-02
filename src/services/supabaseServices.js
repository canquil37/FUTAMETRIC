import { supabase } from '@/lib/customSupabaseClient';

const getUserId = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user?.id;
};

export const supabaseServices = {
  // --- Auth Helper ---
  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  // --- Tasks ---
  getTasks: async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        term,
        task_checklist_items (*)
      `)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  createTask: async (task) => {
    const userId = await getUserId();
    // Ensure term is present, default to 'corto_plazo' if not provided
    const taskWithTerm = {
      ...task,
      term: task.term || 'corto_plazo',
      owner_id: userId
    };

    const { data, error } = await supabase
      .from('tasks')
      .insert([taskWithTerm])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  updateTask: async (id, updates) => {
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  deleteTask: async (id) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // --- Checklist ---
  updateChecklistItems: async (taskId, items) => {
    await supabase.from('task_checklist_items').delete().eq('task_id', taskId);
    
    const itemsToInsert = items.map(item => ({
      task_id: taskId,
      text: item.text,
      is_completed: item.is_completed || item.done
    }));
    
    if (itemsToInsert.length > 0) {
      const { error } = await supabase.from('task_checklist_items').insert(itemsToInsert);
      if (error) throw error;
    }
  },

  // --- Inbox ---
  getInboxItems: async () => {
    const { data, error } = await supabase
      .from('inbox_items')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  createInboxItem: async (item) => {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('inbox_items')
      .insert([{ ...item, owner_id: userId }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  deleteInboxItem: async (id) => {
    const { error } = await supabase
      .from('inbox_items')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  convertInboxItem: async (id, targetType, targetId) => {
    const { error } = await supabase
      .from('inbox_items')
      .update({ converted_to_type: targetType, converted_to_id: targetId })
      .eq('id', id);
    if (error) throw error;
  },

  // --- Meetings ---
  getMeetings: async () => {
    const { data, error } = await supabase
      .from('meetings')
      .select(`
        *,
        meeting_action_items (*)
      `)
      .order('date', { ascending: false });
    if (error) throw error;
    return data;
  },

  createMeeting: async (meeting) => {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('meetings')
      .insert([{ ...meeting, owner_id: userId }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  updateMeeting: async (id, updates) => {
    const { data, error } = await supabase
      .from('meetings')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  uploadMeetingAudio: async (meetingId, file) => {
    const userId = await getUserId();
    const filePath = `${userId}/meetings/${meetingId}/${Date.now()}_${file.name}`;
    
    const { error: uploadError } = await supabase.storage
      .from('futametric-audio')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('futametric-audio')
      .getPublicUrl(filePath);

    return publicUrl;
  },

  // --- Commitments ---
  getCommitments: async () => {
    const { data, error } = await supabase
      .from('commitments')
      .select('*')
      .order('due_date', { ascending: true });
    if (error) throw error;
    return data;
  },

  createCommitment: async (commitment) => {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('commitments')
      .insert([{ ...commitment, owner_id: userId }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  updateCommitment: async (id, updates) => {
    const { data, error } = await supabase
      .from('commitments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  deleteCommitment: async (id) => {
    const { error } = await supabase.from('commitments').delete().eq('id', id);
    if (error) throw error;
  },

  // --- Team ---
  getTeamMembers: async () => {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  createTeamMember: async (member) => {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('team_members')
      .insert([{ ...member, owner_id: userId }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  updateTeamMember: async (id, updates) => {
    const { data, error } = await supabase
      .from('team_members')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  deleteTeamMember: async (id) => {
    const { error } = await supabase.from('team_members').delete().eq('id', id);
    if (error) throw error;
  },

  // --- Templates ---
  getTemplates: async () => {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  createTemplate: async (template) => {
    const userId = await getUserId();
    const { data, error } = await supabase
      .from('templates')
      .insert([{ ...template, owner_id: userId }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // --- Automations ---
  getAutomations: async () => {
    const { data, error } = await supabase
      .from('automation_catalog')
      .select('*');
    if (error) throw error;
    return data;
  },

  toggleAutomation: async (id, isEnabled) => {
    const { error } = await supabase
      .from('automation_catalog')
      .update({ is_enabled: isEnabled })
      .eq('id', id);
    if (error) throw error;
  },

  // --- Settings ---
  getUserSettings: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
      
    if (error) throw error;

    if (!data) {
        const defaultSettings = {
            user_id: user.id,
            theme: 'darkPro',
            language: 'es',
            notifications_enabled: true
        };
        
        const { data: newData, error: insertError } = await supabase
            .from('user_settings')
            .upsert(defaultSettings, { onConflict: 'user_id' })
            .select()
            .single();
            
        if (insertError) throw insertError;
        return newData;
    }
    return data;
  },

  updateUserSettings: async (updates) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("No user authenticated");

    const { data, error } = await supabase
      .from('user_settings')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  
  // --- KPIs ---
  getKPIData: async () => {
    const userId = await getUserId();
    const today = new Date().toISOString().split('T')[0];
    
    const { count: totalTasks } = await supabase.from('tasks').select('*', { count: 'exact', head: true }).eq('owner_id', userId);
    const { count: completedTasks } = await supabase.from('tasks').select('*', { count: 'exact', head: true }).eq('owner_id', userId).eq('status', 'completada');
    const { count: overdueTasks } = await supabase.from('tasks').select('*', { count: 'exact', head: true }).eq('owner_id', userId).lt('due_date', today).neq('status', 'completada');
    
    return {
      totalTasks: totalTasks || 0,
      completedTasks: completedTasks || 0,
      overdueTasks: overdueTasks || 0,
    };
  }
};