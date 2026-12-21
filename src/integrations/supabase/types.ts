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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      installation_projects: {
        Row: {
          agreed_total_kes: number
          assessment: string
          commissioning_date: string | null
          commissioning_notes: string
          created_at: string
          created_by: string | null
          customer_name: string
          email: string | null
          id: string
          installation_date: string | null
          location: string
          order_id: string | null
          payment_plan: string
          phone: string
          project_number: string
          quote_request_id: string | null
          site_name: string
          status: string
          system_summary: string
          technician: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreed_total_kes?: number
          assessment?: string
          commissioning_date?: string | null
          commissioning_notes?: string
          created_at?: string
          created_by?: string | null
          customer_name: string
          email?: string | null
          id?: string
          installation_date?: string | null
          location: string
          order_id?: string | null
          payment_plan?: string
          phone: string
          project_number?: string
          quote_request_id?: string | null
          site_name: string
          status?: string
          system_summary?: string
          technician?: string
          updated_at?: string
        }
        Update: {
          agreed_total_kes?: number
          assessment?: string
          commissioning_date?: string | null
          commissioning_notes?: string
          created_at?: string
          created_by?: string | null
          customer_name?: string
          email?: string | null
          id?: string
          installation_date?: string | null
          location?: string
          order_id?: string | null
          payment_plan?: string
          phone?: string
          project_number?: string
          quote_request_id?: string | null
          site_name?: string
          status?: string
          system_summary?: string
          technician?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "installation_projects_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installation_projects_quote_request_id_fkey"
            columns: ["quote_request_id"]
            isOneToOne: true
            referencedRelation: "quote_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_draft_items: {
        Row: {
          description: string
          id: string
          invoice_id: string
          item_code: string
          net_kes: number
          position: number
          quantity: number
          tax_category: string
          total_kes: number
          unit_price_kes: number
          vat_kes: number
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          description: string
          id?: string
          invoice_id: string
          item_code?: string
          net_kes: number
          position: number
          quantity: number
          tax_category: string
          total_kes: number
          unit_price_kes: number
          vat_kes: number
          vat_rate: number
        }
        Update: {
          description?: string
          id?: string
          invoice_id?: string
          item_code?: string
          net_kes?: number
          position?: number
          quantity?: number
          tax_category?: string
          total_kes?: number
          unit_price_kes?: number
          vat_kes?: number
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_draft_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_drafts: {
        Row: {
          created_at: string
          created_by: string
          customer_address: string
          customer_name: string
          customer_pin: string
          draft_number: string
          due_date: string | null
          id: string
          invoice_date: string
          notes: string
          payment_details: string
          payment_link_expires_at: string | null
          payment_token: string | null
          project_id: string | null
          revision: number
          seller: NonNullable<Json>
          status: string
          subtotal_kes: number
          total_kes: number
          updated_at: string
          vat_kes: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          customer_address?: string
          customer_name: string
          customer_pin?: string
          draft_number?: string
          due_date?: string | null
          id?: string
          invoice_date: string
          notes?: string
          payment_details: string
          payment_link_expires_at?: string | null
          payment_token?: string | null
          project_id?: string | null
          revision?: number
          seller: NonNullable<Json>
          status?: string
          subtotal_kes?: number
          total_kes?: number
          updated_at?: string
          vat_kes?: number
        }
        Update: {
          created_at?: string
          created_by?: string
          customer_address?: string
          customer_name?: string
          customer_pin?: string
          draft_number?: string
          due_date?: string | null
          id?: string
          invoice_date?: string
          notes?: string
          payment_details?: string
          payment_link_expires_at?: string | null
          payment_token?: string | null
          project_id?: string | null
          revision?: number
          seller?: NonNullable<Json>
          status?: string
          subtotal_kes?: number
          total_kes?: number
          updated_at?: string
          vat_kes?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_drafts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_mpesa_submissions: {
        Row: {
          amount_kes: number
          created_at: string
          id: string
          invoice_id: string
          mpesa_code: string
          payment_id: string | null
          phone: string
          project_id: string
          received_on: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_kes: number
          created_at?: string
          id?: string
          invoice_id: string
          mpesa_code: string
          payment_id?: string | null
          phone: string
          project_id: string
          received_on?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          amount_kes?: number
          created_at?: string
          id?: string
          invoice_id?: string
          mpesa_code?: string
          payment_id?: string | null
          phone?: string
          project_id?: string
          received_on?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_mpesa_submissions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_mpesa_submissions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "project_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_mpesa_submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          id: string
          line_total_kes: number
          order_id: string
          product_id: string | null
          product_name: string
          quantity: number
          unit_price_kes: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          line_total_kes: number
          order_id: string
          product_id?: string | null
          product_name: string
          quantity: number
          unit_price_kes: number
        }
        Update: {
          id?: string
          line_total_kes?: number
          order_id?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          unit_price_kes?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string | null
          county: string
          created_at: string
          customer_name: string
          email: string | null
          fulfilment: string
          id: string
          mpesa_code: string | null
          mpesa_phone: string | null
          notes: string | null
          order_number: string
          paid_at: string | null
          payment_submitted_at: string | null
          phone: string
          status: string
          subtotal_kes: number
          total_kes: number
          town: string
          updated_at: string
          wants_installation: boolean
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          county: string
          created_at?: string
          customer_name: string
          email?: string | null
          fulfilment?: string
          id?: string
          mpesa_code?: string | null
          mpesa_phone?: string | null
          notes?: string | null
          order_number?: string
          paid_at?: string | null
          payment_submitted_at?: string | null
          phone: string
          status?: string
          subtotal_kes: number
          total_kes: number
          town: string
          updated_at?: string
          wants_installation?: boolean
        }
        Update: {
          address?: string | null
          county?: string
          created_at?: string
          customer_name?: string
          email?: string | null
          fulfilment?: string
          id?: string
          mpesa_code?: string | null
          mpesa_phone?: string | null
          notes?: string | null
          order_number?: string
          paid_at?: string | null
          payment_submitted_at?: string | null
          phone?: string
          status?: string
          subtotal_kes?: number
          total_kes?: number
          town?: string
          updated_at?: string
          wants_installation?: boolean
        }
        Relationships: []
      }
      product_costs: {
        Row: {
          cost: number
          currency: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          cost: number
          currency?: string
          product_id: string
        }
        Update: {
          cost?: number
          currency?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_costs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          attachment_name: string | null
          attachment_url: string | null
          author_name: string
          body: string
          category: string
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          excerpt: string
          id: string
          published_at: string | null
          slug: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_url?: string | null
          author_name?: string
          body?: string
          category?: string
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string
          id?: string
          published_at?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          attachment_name?: string | null
          attachment_url?: string | null
          author_name?: string
          body?: string
          category?: string
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string
          id?: string
          published_at?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          brand: string
          category: string
          created_at: string
          featured: boolean
          id: string
          image_url: string
          is_active: boolean
          name: string
          price_kes: number
          price_on_request: boolean
          short_description: string
          slug: string
          sort_order: number
          specs: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brand: string
          category: string
          created_at?: string
          featured?: boolean
          id?: string
          image_url?: string
          is_active?: boolean
          name: string
          price_kes?: number
          price_on_request?: boolean
          short_description?: string
          slug: string
          sort_order?: number
          specs?: NonNullable<Json>
        }
        Update: {
          brand?: string
          category?: string
          created_at?: string
          featured?: boolean
          id?: string
          image_url?: string
          is_active?: boolean
          name?: string
          price_kes?: number
          price_on_request?: boolean
          short_description?: string
          slug?: string
          sort_order?: number
          specs?: NonNullable<Json>
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
        }
        Relationships: []
      }
      project_equipment: {
        Row: {
          brand: string
          created_at: string
          equipment_type: string
          id: string
          installed_on: string | null
          model: string
          project_id: string
          quantity: number
          serial_number: string
          warranty_notes: string
          warranty_until: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string
          created_at?: string
          equipment_type: string
          id?: string
          installed_on?: string | null
          model?: string
          project_id: string
          quantity?: number
          serial_number?: string
          warranty_notes?: string
          warranty_until?: string | null
        }
        Update: {
          brand?: string
          created_at?: string
          equipment_type?: string
          id?: string
          installed_on?: string | null
          model?: string
          project_id?: string
          quantity?: number
          serial_number?: string
          warranty_notes?: string
          warranty_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_equipment_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_history: {
        Row: {
          action: string
          actor_id: string | null
          after_data: NonNullable<Json>
          before_data: Json | null
          created_at: string
          entity: string
          id: string
          project_id: string
          record_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after_data: NonNullable<Json>
          before_data?: Json | null
          created_at?: string
          entity: string
          id?: string
          project_id: string
          record_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_data?: NonNullable<Json>
          before_data?: Json | null
          created_at?: string
          entity?: string
          id?: string
          project_id?: string
          record_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_payments: {
        Row: {
          amount_kes: number
          created_at: string
          due_on: string | null
          id: string
          invoice_id: string | null
          notes: string
          project_id: string
          received_on: string | null
          reference: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_kes: number
          created_at?: string
          due_on?: string | null
          id?: string
          invoice_id?: string | null
          notes?: string
          project_id: string
          received_on?: string | null
          reference?: string
          status?: string
        }
        Update: {
          amount_kes?: number
          created_at?: string
          due_on?: string | null
          id?: string
          invoice_id?: string | null
          notes?: string
          project_id?: string
          received_on?: string | null
          reference?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_service_events: {
        Row: {
          created_at: string
          description: string
          equipment_id: string | null
          id: string
          kind: string
          project_id: string
          resolution: string
          resolved_on: string | null
          scheduled_on: string | null
          status: string
          technician: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          equipment_id?: string | null
          id?: string
          kind?: string
          project_id: string
          resolution?: string
          resolved_on?: string | null
          scheduled_on?: string | null
          status?: string
          technician?: string
        }
        Update: {
          created_at?: string
          description?: string
          equipment_id?: string | null
          id?: string
          kind?: string
          project_id?: string
          resolution?: string
          resolved_on?: string | null
          scheduled_on?: string | null
          status?: string
          technician?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_service_events_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "project_equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_service_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "installation_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_requests: {
        Row: {
          contact: string
          created_at: string
          details: string | null
          id: string
          location: string | null
          name: string
          project_type: string | null
          sizing: Json | null
        }
        ComputedFields: never
        Insert: {
          contact: string
          created_at?: string
          details?: string | null
          id?: string
          location?: string | null
          name: string
          project_type?: string | null
          sizing?: Json | null
        }
        Update: {
          contact?: string
          created_at?: string
          details?: string | null
          id?: string
          location?: string | null
          name?: string
          project_type?: string | null
          sizing?: Json | null
        }
        Relationships: []
      }
      shop_settings: {
        Row: {
          eur_kes: number
          id: number
          margin_pct: number
          updated_at: string
          usd_kes: number
          vat_pct: number
        }
        ComputedFields: never
        Insert: {
          eur_kes?: number
          id?: number
          margin_pct?: number
          updated_at?: string
          usd_kes?: number
          vat_pct?: number
        }
        Update: {
          eur_kes?: number
          id?: number
          margin_pct?: number
          updated_at?: string
          usd_kes?: number
          vat_pct?: number
        }
        Relationships: []
      }
      staff_invitations: {
        Row: {
          claimed_at: string | null
          claimed_by: string | null
          created_at: string
          email: string
          invited_by: string | null
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          claimed_by?: string | null
          created_at?: string
          email: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          claimed_at?: string | null
          claimed_by?: string | null
          created_at?: string
          email?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      compute_price_kes: {
        Args: { _cost: number; _currency: string }
        Returns: number
      }
      create_invoice_payment_link: {
        Args: { _invoice_id: string }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      invite_tracker_staff: {
        Args: { _email: string; _role: Database["public"]["Enums"]["app_role"] }
        Returns: undefined
      }
      review_invoice_mpesa: {
        Args: { _confirm: boolean; _id: string; _received_on: string }
        Returns: string
      }
      revoke_invoice_payment_link: {
        Args: { _invoice_id: string }
        Returns: undefined
      }
      save_invoice_draft: { Args: { _draft: Json }; Returns: string }
      submit_invoice_mpesa: {
        Args: { _amount: number; _code: string; _phone: string; _token: string }
        Returns: string
      }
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
