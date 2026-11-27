export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      ai_conversations: {
        Row: {
          created_at: string;
          id: number;
          prompt: string;
          response: string;
          title: string;
          tokens_used: number;
          user_id: string;
          workflow_id: string;
        };
        Insert: {
          created_at?: string;
          id?: never;
          prompt: string;
          response: string;
          title: string;
          tokens_used?: number;
          user_id: string;
          workflow_id: string;
        };
        Update: {
          created_at?: string;
          id?: never;
          prompt?: string;
          response?: string;
          title?: string;
          tokens_used?: number;
          user_id?: string;
          workflow_id?: string;
        };
        Relationships: [];
      };
      articles: {
        Row: {
          author_id: string | null;
          category: string;
          content: string;
          created_at: string;
          excerpt: string;
          featured: boolean;
          id: number;
          published: boolean;
          read_time: string;
          slug: string;
          tags: string[];
          title: string;
          updated_at: string;
        };
        Insert: {
          author_id?: string | null;
          category: string;
          content: string;
          created_at?: string;
          excerpt: string;
          featured?: boolean;
          id?: never;
          published?: boolean;
          read_time?: string;
          slug: string;
          tags?: string[];
          title: string;
          updated_at?: string;
        };
        Update: {
          author_id?: string | null;
          category?: string;
          content?: string;
          created_at?: string;
          excerpt?: string;
          featured?: boolean;
          id?: never;
          published?: boolean;
          read_time?: string;
          slug?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      feedback: {
        Row: {
          category: string;
          created_at: string;
          email: string;
          id: number;
          message: string;
          name: string;
          source: string;
          status: string;
          subject: string;
          user_id: string | null;
        };
        Insert: {
          category: string;
          created_at?: string;
          email: string;
          id?: never;
          message: string;
          name: string;
          source?: string;
          status?: string;
          subject: string;
          user_id?: string | null;
        };
        Update: {
          category?: string;
          created_at?: string;
          email?: string;
          id?: never;
          message?: string;
          name?: string;
          source?: string;
          status?: string;
          subject?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      notes: {
        Row: {
          content: string;
          created_at: string;
          id: number;
          is_pinned: boolean;
          project_id: number | null;
          tags: string[];
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          content?: string;
          created_at?: string;
          id?: never;
          is_pinned?: boolean;
          project_id?: number | null;
          tags?: string[];
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          content?: string;
          created_at?: string;
          id?: never;
          is_pinned?: boolean;
          project_id?: number | null;
          tags?: string[];
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notes_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          action_href: string | null;
          body: string;
          created_at: string;
          id: number;
          is_read: boolean;
          kind: string;
          title: string;
          user_id: string;
        };
        Insert: {
          action_href?: string | null;
          body: string;
          created_at?: string;
          id?: never;
          is_read?: boolean;
          kind?: string;
          title: string;
          user_id: string;
        };
        Update: {
          action_href?: string | null;
          body?: string;
          created_at?: string;
          id?: never;
          is_read?: boolean;
          kind?: string;
          title?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          ai_credits_used: number;
          avatar_url: string;
          bio: string;
          created_at: string;
          email: string;
          full_name: string;
          id: string;
          plan: string;
          role: string;
          updated_at: string;
        };
        Insert: {
          ai_credits_used?: number;
          avatar_url?: string;
          bio?: string;
          created_at?: string;
          email?: string;
          full_name?: string;
          id: string;
          plan?: string;
          role?: string;
          updated_at?: string;
        };
        Update: {
          ai_credits_used?: number;
          avatar_url?: string;
          bio?: string;
          created_at?: string;
          email?: string;
          full_name?: string;
          id?: string;
          plan?: string;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          created_at: string;
          description: string;
          due_date: string | null;
          id: number;
          priority: string;
          progress: number;
          status: string;
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          description?: string;
          due_date?: string | null;
          id?: never;
          priority?: string;
          progress?: number;
          status?: string;
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          due_date?: string | null;
          id?: never;
          priority?: string;
          progress?: number;
          status?: string;
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      saved_tools: {
        Row: {
          category: string;
          created_at: string;
          id: number;
          tool_name: string;
          tool_slug: string;
          user_id: string;
        };
        Insert: {
          category: string;
          created_at?: string;
          id?: never;
          tool_name: string;
          tool_slug: string;
          user_id: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          id?: never;
          tool_name?: string;
          tool_slug?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      subscriptions: {
        Row: {
          billing_cycle: string;
          created_at: string;
          current_period_end: string | null;
          id: number;
          plan: string;
          status: string;
          updated_at: string;
          user_id: string;
          verified_payment: boolean;
        };
        Insert: {
          billing_cycle?: string;
          created_at?: string;
          current_period_end?: string | null;
          id?: never;
          plan?: string;
          status?: string;
          updated_at?: string;
          user_id: string;
          verified_payment?: boolean;
        };
        Update: {
          billing_cycle?: string;
          created_at?: string;
          current_period_end?: string | null;
          id?: never;
          plan?: string;
          status?: string;
          updated_at?: string;
          user_id?: string;
          verified_payment?: boolean;
        };
        Relationships: [];
      };
      tasks: {
        Row: {
          completed_at: string | null;
          created_at: string;
          due_date: string | null;
          id: number;
          is_completed: boolean;
          notes: string;
          priority: string;
          project_id: number | null;
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          completed_at?: string | null;
          created_at?: string;
          due_date?: string | null;
          id?: never;
          is_completed?: boolean;
          notes?: string;
          priority?: string;
          project_id?: number | null;
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          completed_at?: string | null;
          created_at?: string;
          due_date?: string | null;
          id?: never;
          is_completed?: boolean;
          notes?: string;
          priority?: string;
          project_id?: number | null;
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      tool_usage: {
        Row: {
          action_type: string;
          created_at: string;
          id: number;
          tool_slug: string;
          user_id: string | null;
        };
        Insert: {
          action_type?: string;
          created_at?: string;
          id?: never;
          tool_slug: string;
          user_id?: string | null;
        };
        Update: {
          action_type?: string;
          created_at?: string;
          id?: never;
          tool_slug?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      tools: {
        Row: {
          category: string;
          created_at: string;
          formula: string;
          id: number;
          is_active: boolean;
          is_featured: boolean;
          name: string;
          short_description: string;
          slug: string;
          updated_at: string;
        };
        Insert: {
          category: string;
          created_at?: string;
          formula?: string;
          id?: never;
          is_active?: boolean;
          is_featured?: boolean;
          name: string;
          short_description: string;
          slug: string;
          updated_at?: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          formula?: string;
          id?: never;
          is_active?: boolean;
          is_featured?: boolean;
          name?: string;
          short_description?: string;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      admin_update_subscription: {
        Args: {
          p_billing_cycle: string;
          p_plan: string;
          p_status: string;
          p_sub_id: number;
          p_verified_payment: boolean;
        };
        Returns: undefined;
      };
      admin_update_user_account: {
        Args: {
          p_plan: string;
          p_role: string;
          p_target_user_id: string;
        };
        Returns: undefined;
      };
      consume_ai_credit: {
        Args: {
          p_prompt: string;
          p_response: string;
          p_save?: boolean;
          p_title: string;
          p_tokens?: number;
          p_workflow_id: string;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type TaskRow = Database["public"]["Tables"]["tasks"]["Row"];
export type NoteRow = Database["public"]["Tables"]["notes"]["Row"];
export type SavedToolRow = Database["public"]["Tables"]["saved_tools"]["Row"];
export type AiConversationRow = Database["public"]["Tables"]["ai_conversations"]["Row"];
export type NotificationRow = Database["public"]["Tables"]["notifications"]["Row"];
export type SubscriptionRow = Database["public"]["Tables"]["subscriptions"]["Row"];
export type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];
export type FeedbackRow = Database["public"]["Tables"]["feedback"]["Row"];
export type ManagedToolRow = Database["public"]["Tables"]["tools"]["Row"];
