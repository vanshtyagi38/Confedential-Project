export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_activity_log: {
        Row: {
          action: string
          admin_user_id: string
          created_at: string
          details: Json | null
          id: string
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_user_id: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          admin_user_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      admin_notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string
          sent_by: string
          target: string
          target_user_ids: string[] | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message: string
          sent_by: string
          target?: string
          target_user_ids?: string[] | null
          title: string
          type?: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string
          sent_by?: string
          target?: string
          target_user_ids?: string[] | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      api_alert_thresholds: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_triggered_at: string | null
          metric_name: string
          threshold_value: number
          updated_at: string
          window_minutes: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          metric_name: string
          threshold_value: number
          updated_at?: string
          window_minutes?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          metric_name?: string
          threshold_value?: number
          updated_at?: string
          window_minutes?: number
        }
        Relationships: []
      }
      api_alerts: {
        Row: {
          alert_type: string
          created_at: string
          current_value: number
          details: Json | null
          id: string
          metric_name: string
          resolved_at: string | null
          threshold_value: number
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          current_value: number
          details?: Json | null
          id?: string
          metric_name: string
          resolved_at?: string | null
          threshold_value: number
        }
        Update: {
          alert_type?: string
          created_at?: string
          current_value?: number
          details?: Json | null
          id?: string
          metric_name?: string
          resolved_at?: string | null
          threshold_value?: number
        }
        Relationships: []
      }
      api_request_logs: {
        Row: {
          api_version: string | null
          created_at: string
          error_message: string | null
          function_name: string
          id: string
          ip_address: string | null
          method: string
          response_time_ms: number
          status_code: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          api_version?: string | null
          created_at?: string
          error_message?: string | null
          function_name: string
          id?: string
          ip_address?: string | null
          method?: string
          response_time_ms: number
          status_code: number
          user_id?: string | null
        }
        Update: {
          api_version?: string | null
          created_at?: string
          error_message?: string | null
          function_name?: string
          id?: string
          ip_address?: string | null
          method?: string
          response_time_ms?: number
          status_code?: number
          user_id?: string | null
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          companion_slug: string
          content: string
          created_at: string | null
          id: string
          image_url: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          companion_slug: string
          content: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          role: string
          user_id: string
        }
        Update: {
          companion_slug?: string
          content?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      companion_applications: {
        Row: {
          admin_status: string
          age: number
          bio: string
          city: string
          created_at: string
          gender: string
          id: string
          image_url: string | null
          interests: string | null
          languages: string
          name: string
          payment_amount: number
          payment_reference: string | null
          payment_status: string
          rejection_reason: string | null
          tag: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_status?: string
          age: number
          bio?: string
          city?: string
          created_at?: string
          gender?: string
          id?: string
          image_url?: string | null
          interests?: string | null
          languages?: string
          name: string
          payment_amount?: number
          payment_reference?: string | null
          payment_status?: string
          rejection_reason?: string | null
          tag?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_status?: string
          age?: number
          bio?: string
          city?: string
          created_at?: string
          gender?: string
          id?: string
          image_url?: string | null
          interests?: string | null
          languages?: string
          name?: string
          payment_amount?: number
          payment_reference?: string | null
          payment_status?: string
          rejection_reason?: string | null
          tag?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      companion_reports: {
        Row: {
          companion_slug: string
          created_at: string
          id: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          companion_slug: string
          created_at?: string
          id?: string
          reason?: string
          user_id: string
        }
        Update: {
          companion_slug?: string
          created_at?: string
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      companion_wishlist: {
        Row: {
          bio: string | null
          city: string | null
          created_at: string
          email: string | null
          gender: string | null
          id: string
          name: string
          phone: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          id?: string
          name: string
          phone?: string | null
          user_id: string
        }
        Update: {
          bio?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          id?: string
          name?: string
          phone?: string | null
          user_id?: string
        }
        Relationships: []
      }
      companions: {
        Row: {
          age: number
          banned_at: string | null
          bio: string
          city: string
          created_at: string
          gender: string
          id: string
          image_key: string | null
          image_url: string | null
          interests: string | null
          is_real_user: boolean
          languages: string
          name: string
          owner_user_id: string | null
          rate_per_min: number
          slug: string
          status: string
          tag: string
          updated_at: string
          upi_id: string | null
        }
        ComputedFields: never
        Insert: {
          age: number
          banned_at?: string | null
          bio?: string
          city?: string
          created_at?: string
          gender?: string
          id?: string
          image_key?: string | null
          image_url?: string | null
          interests?: string | null
          is_real_user?: boolean
          languages?: string
          name: string
          owner_user_id?: string | null
          rate_per_min?: number
          slug: string
          status?: string
          tag?: string
          updated_at?: string
          upi_id?: string | null
        }
        Update: {
          age?: number
          banned_at?: string | null
          bio?: string
          city?: string
          created_at?: string
          gender?: string
          id?: string
          image_key?: string | null
          image_url?: string | null
          interests?: string | null
          is_real_user?: boolean
          languages?: string
          name?: string
          owner_user_id?: string | null
          rate_per_min?: number
          slug?: string
          status?: string
          tag?: string
          updated_at?: string
          upi_id?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      payment_gateway_settings: {
        Row: {
          id: string
          phonepe_enabled: boolean
          razorpay_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          phonepe_enabled?: boolean
          razorpay_enabled?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          phonepe_enabled?: boolean
          razorpay_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      recharge_orders: {
        Row: {
          amount_paise: number
          created_at: string
          credited_at: string | null
          id: string
          minutes: number
          plan_id: string
          provider: string
          provider_order_id: string
          provider_payment_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paise: number
          created_at?: string
          credited_at?: string | null
          id?: string
          minutes: number
          plan_id: string
          provider: string
          provider_order_id: string
          provider_payment_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_paise?: number
          created_at?: string
          credited_at?: string | null
          id?: string
          minutes?: number
          plan_id?: string
          provider?: string
          provider_order_id?: string
          provider_payment_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      recharge_packages: {
        Row: {
          bonus: number
          created_at: string
          features: string[]
          highlight: boolean
          id: string
          is_active: boolean
          is_night: boolean
          label: string
          minutes: number
          per_min_text: string
          plan_id: string
          price: number
          sort_order: number
          tagline: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bonus?: number
          created_at?: string
          features?: string[]
          highlight?: boolean
          id?: string
          is_active?: boolean
          is_night?: boolean
          label: string
          minutes: number
          per_min_text?: string
          plan_id: string
          price: number
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Update: {
          bonus?: number
          created_at?: string
          features?: string[]
          highlight?: boolean
          id?: string
          is_active?: boolean
          is_night?: boolean
          label?: string
          minutes?: number
          per_min_text?: string
          plan_id?: string
          price?: number
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Relationships: []
      }
      reels: {
        Row: {
          caption: string | null
          companion_slug: string | null
          created_at: string
          id: string
          is_active: boolean
          likes_count: number
          sort_order: number
          thumbnail_url: string | null
          video_url: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          companion_slug?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          likes_count?: number
          sort_order?: number
          thumbnail_url?: string | null
          video_url: string
        }
        Update: {
          caption?: string | null
          companion_slug?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          likes_count?: number
          sort_order?: number
          thumbnail_url?: string | null
          video_url?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referral_code: string
          referred_user_id: string | null
          referrer_user_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referral_code: string
          referred_user_id?: string | null
          referrer_user_id: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string
          referred_user_id?: string | null
          referrer_user_id?: string
          status?: string
        }
        Relationships: []
      }
      security_events: {
        Row: {
          created_at: string
          details: Json | null
          event_type: string
          id: string
          ip_address: string | null
          severity: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          severity?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          details?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      seo_page_views: {
        Row: {
          id: string
          slug: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          slug: string
          viewed_at?: string
        }
        Update: {
          id?: string
          slug?: string
          viewed_at?: string
        }
        Relationships: []
      }
      seo_pages: {
        Row: {
          city: string | null
          content_html: string
          created_at: string
          created_by: string | null
          faq_json: Json | null
          id: string
          meta_description: string
          page_type: string
          primary_keyword: string
          related_slugs: string[] | null
          secondary_keywords: string | null
          slug: string
          status: string
          template_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          content_html?: string
          created_at?: string
          created_by?: string | null
          faq_json?: Json | null
          id?: string
          meta_description?: string
          page_type?: string
          primary_keyword?: string
          related_slugs?: string[] | null
          secondary_keywords?: string | null
          slug: string
          status?: string
          template_id?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          city?: string | null
          content_html?: string
          created_at?: string
          created_by?: string | null
          faq_json?: Json | null
          id?: string
          meta_description?: string
          page_type?: string
          primary_keyword?: string
          related_slugs?: string[] | null
          secondary_keywords?: string | null
          slug?: string
          status?: string
          template_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      seo_templates: {
        Row: {
          content_prompt: string
          created_at: string
          id: string
          name: string
          title_template: string
        }
        ComputedFields: never
        Insert: {
          content_prompt?: string
          created_at?: string
          id: string
          name?: string
          title_template?: string
        }
        Update: {
          content_prompt?: string
          created_at?: string
          id?: string
          name?: string
          title_template?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          image_url: string | null
          is_read: boolean
          sender: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_read?: boolean
          sender?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_read?: boolean
          sender?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_blocks: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
          id?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      user_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          image_url: string | null
          room_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          room_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          room_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_chat_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "user_chat_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      user_chat_rooms: {
        Row: {
          created_at: string
          id: string
          user_a_id: string
          user_b_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_a_id: string
          user_b_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_a_id?: string
          user_b_id?: string
        }
        Relationships: []
      }
      user_presence: {
        Row: {
          is_online: boolean
          last_seen: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          is_online?: boolean
          last_seen?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          is_online?: boolean
          last_seen?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          age: number
          balance_minutes: number
          city: string | null
          college_company: string | null
          contact: string | null
          country: string | null
          created_at: string | null
          display_name: string | null
          email: string | null
          facebook: string | null
          gender: string
          id: string
          image_url: string | null
          instagram: string | null
          linkedin: string | null
          preferred_gender: string
          referral_code: string | null
          snapchat: string | null
          spin_credits: number
          state: string | null
          user_id: string
          user_status: string
        }
        ComputedFields: never
        Insert: {
          age: number
          balance_minutes?: number
          city?: string | null
          college_company?: string | null
          contact?: string | null
          country?: string | null
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          facebook?: string | null
          gender: string
          id?: string
          image_url?: string | null
          instagram?: string | null
          linkedin?: string | null
          preferred_gender: string
          referral_code?: string | null
          snapchat?: string | null
          spin_credits?: number
          state?: string | null
          user_id: string
          user_status?: string
        }
        Update: {
          age?: number
          balance_minutes?: number
          city?: string | null
          college_company?: string | null
          contact?: string | null
          country?: string | null
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          facebook?: string | null
          gender?: string
          id?: string
          image_url?: string | null
          instagram?: string | null
          linkedin?: string | null
          preferred_gender?: string
          referral_code?: string | null
          snapchat?: string | null
          spin_credits?: number
          state?: string | null
          user_id?: string
          user_status?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_streaks: {
        Row: {
          created_at: string
          current_streak: number
          id: string
          last_activity_date: string | null
          longest_streak: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number | null
          created_at: string | null
          description: string | null
          id: string
          minutes: number
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          minutes: number
          type: string
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          minutes?: number
          type?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      credit_verified_recharge: {
        Args: {
          p_amount_paise: number
          p_order_id: string
          p_payment_id: string
          p_provider: string
        }
        Returns: Json
      }
      deduct_chat_minute: {
        Args: { p_companion_slug: string; p_user_id: string }
        Returns: number
      }
      deduct_chat_time: {
        Args: { p_amount?: number; p_companion_slug: string; p_user_id: string }
        Returns: number
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_online_status: {
        Args: { p_user_ids: string[] }
        Returns: {
          is_online: boolean
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      process_referral: {
        Args: { p_referral_code: string; p_referred_user_id: string }
        Returns: boolean
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      try_assign_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
