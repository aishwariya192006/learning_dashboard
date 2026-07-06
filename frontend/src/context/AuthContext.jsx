import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let subscription = null;
    
    const initializeAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) throw error;
        
        if (session?.user) {
          await fetchProfile(session.user);
        } else {
          setUser(null);
          setLoading(false);
        }

        const { data } = supabase.auth.onAuthStateChange(async (_event, session) => {
          if (session?.user) {
            await fetchProfile(session.user);
          } else {
            setUser(null);
            setLoading(false);
          }
        });
        
        subscription = data.subscription;
      } catch (err) {
        console.error('Auth initialization error:', err.message);
        setUser(null);
        setLoading(false);
      }
    };

    initializeAuth();
    
    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (authUser) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();
        
      if (error && error.code !== 'PGRST116') {
        throw error;
      }
      
      setUser({ ...authUser, ...data });
    } catch (error) {
      console.error('Error fetching profile:', error.message);
      setUser(authUser);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      
      return { success: true };
    } catch (error) {
      console.error("Login attempt failed:", error.message);
      return { 
        success: false, 
        error: error.message || 'Authentication failed'
      };
    }
  };

  const register = async (name, email, password, role = 'user', skills = []) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            role,
            skills
          }
        }
      });
      
      if (error) throw error;

      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            { id: data.user.id, name, email, role, skills }
          ]);
          
        if (profileError && profileError.code !== '23505') { 
          console.error("Profile creation error:", profileError.message);
        }
      }

      return { success: true };
    } catch (error) {
      console.error("Registration attempt failed:", error.message);
      return { 
        success: false, 
        error: error.message || 'Registration failed'
      };
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } catch (error) {
      console.error("Sign out error:", error.message);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      if (!user?.id) throw new Error('No authenticated user found');

      const { data, error } = await supabase
        .from('profiles')
        .update(profileData)
        .eq('id', user.id)
        .select()
        .single();
        
      if (error) throw error;

      setUser({ ...user, ...data });
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
