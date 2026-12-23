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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          city: string
          created_at: string
          details: string
          district: string
          id: string
          is_default: boolean
          label: string
          landmark: string
          latitude: number | null
          longitude: number | null
          phone: string
          recipient_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          details?: string
          district?: string
          id?: string
          is_default?: boolean
          label?: string
          landmark?: string
          latitude?: number | null
          longitude?: number | null
          phone: string
          recipient_name: string
          user_id: string
        }
        Update: {
          city?: string
          created_at?: string
          details?: string
          district?: string
          id?: string
          is_default?: boolean
          label?: string
          landmark?: string
          latitude?: number | null
          longitude?: number | null
          phone?: string
          recipient_name?: string
          user_id?: string
        }
        Relationships: []
      }
      banners: {
        Row: {
          created_at: string
          cta_label: string
          id: string
          image_url: string
          is_active: boolean
          link_url: string
          sort_order: number
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_label?: string
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_label?: string
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bottom_nav_items: {
        Row: {
          created_at: string | null
          icon_name: string
          id: string
          is_active: boolean | null
          is_cart_badge: boolean | null
          path: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          icon_name: string
          id?: string
          is_active?: boolean | null
          is_cart_badge?: boolean | null
          path: string
          sort_order?: number | null
          title: string
        }
        Update: {
          created_at?: string | null
          icon_name?: string
          id?: string
          is_active?: boolean | null
          is_cart_badge?: boolean | null
          path?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: []
      }
      brands: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          slug: string | null
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          slug?: string | null
          sort_order?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          slug?: string | null
          sort_order?: number | null
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          color: string | null
          created_at: string
          id: string
          product_id: string
          quantity: number
          size: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          product_id: string
          quantity?: number
          size?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          product_id?: string
          quantity?: number
          size?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          icon: string
          id: string
          image_url: string | null
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          image_url?: string | null
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      couriers: {
        Row: {
          account_enabled: boolean
          city: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          phone: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_enabled?: boolean
          city?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          phone?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          account_enabled?: boolean
          city?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          phone?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_active: boolean
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer?: string
          created_at?: string
          id?: string
          is_active?: boolean
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_active?: boolean
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      flash_sales: {
        Row: {
          created_at: string
          discount_percentage: number
          ends_at: string
          id: string
          is_active: boolean
          product_id: string
          starts_at: string
          stock_limit: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_percentage?: number
          ends_at: string
          id?: string
          is_active?: boolean
          product_id: string
          starts_at?: string
          stock_limit?: number
        }
        Update: {
          created_at?: string
          discount_percentage?: number
          ends_at?: string
          id?: string
          is_active?: boolean
          product_id?: string
          starts_at?: string
          stock_limit?: number
        }
        Relationships: [
          {
            foreignKeyName: "flash_sales_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      home_sections: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          section_key: string
          section_type: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          section_key: string
          section_type?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          section_key?: string
          section_type?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          note: string
          product_id: string
          quantity: number
          reference_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          note?: string
          product_id: string
          quantity: number
          reference_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          note?: string
          product_id?: string
          quantity?: number
          reference_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_settings: {
        Row: {
          accent_color: string
          commercial_registration: string
          enabled: boolean
          footer_note: string
          header_note: string
          id: boolean
          invoice_footer_enabled: boolean
          invoice_prefix: string
          invoice_subtitle: string
          invoice_title: string
          logo_url: string
          paper_size: string
          primary_color: string
          secondary_color: string
          show_commercial_registration: boolean
          show_customer_address: boolean
          show_customer_details: boolean
          show_customer_phone: boolean
          show_delivery_fee: boolean
          show_discount: boolean
          show_invoice_date: boolean
          show_invoice_number: boolean
          show_notes: boolean
          show_order_number: boolean
          show_payment_method: boolean
          show_payment_status: boolean
          show_product_description: boolean
          show_product_images: boolean
          show_qr_code: boolean
          show_store_details: boolean
          show_tax_number: boolean
          store_address: string
          store_email: string
          store_name: string
          store_phone: string
          store_tagline: string
          tax_number: string
          thank_you_message: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          commercial_registration?: string
          enabled?: boolean
          footer_note?: string
          header_note?: string
          id?: boolean
          invoice_footer_enabled?: boolean
          invoice_prefix?: string
          invoice_subtitle?: string
          invoice_title?: string
          logo_url?: string
          paper_size?: string
          primary_color?: string
          secondary_color?: string
          show_commercial_registration?: boolean
          show_customer_address?: boolean
          show_customer_details?: boolean
          show_customer_phone?: boolean
          show_delivery_fee?: boolean
          show_discount?: boolean
          show_invoice_date?: boolean
          show_invoice_number?: boolean
          show_notes?: boolean
          show_order_number?: boolean
          show_payment_method?: boolean
          show_payment_status?: boolean
          show_product_description?: boolean
          show_product_images?: boolean
          show_qr_code?: boolean
          show_store_details?: boolean
          show_tax_number?: boolean
          store_address?: string
          store_email?: string
          store_name?: string
          store_phone?: string
          store_tagline?: string
          tax_number?: string
          thank_you_message?: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          commercial_registration?: string
          enabled?: boolean
          footer_note?: string
          header_note?: string
          id?: boolean
          invoice_footer_enabled?: boolean
          invoice_prefix?: string
          invoice_subtitle?: string
          invoice_title?: string
          logo_url?: string
          paper_size?: string
          primary_color?: string
          secondary_color?: string
          show_commercial_registration?: boolean
          show_customer_address?: boolean
          show_customer_details?: boolean
          show_customer_phone?: boolean
          show_delivery_fee?: boolean
          show_discount?: boolean
          show_invoice_date?: boolean
          show_invoice_number?: boolean
          show_notes?: boolean
          show_order_number?: boolean
          show_payment_method?: boolean
          show_payment_status?: boolean
          show_product_description?: boolean
          show_product_images?: boolean
          show_qr_code?: boolean
          show_store_details?: boolean
          show_tax_number?: boolean
          store_address?: string
          store_email?: string
          store_name?: string
          store_phone?: string
          store_tagline?: string
          tax_number?: string
          thank_you_message?: string
          updated_at?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          id: string
          invoice_number: string
          issued_at: string
          order_id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          invoice_number?: string
          issued_at?: string
          order_id: string
          snapshot?: NonNullable<Json>
        }
        Update: {
          id?: string
          invoice_number?: string
          issued_at?: string
          order_id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      nav_items: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_active: boolean
          label: string
          path: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          label: string
          path: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          label?: string
          path?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          created_at: string
          orders: boolean
          promos: boolean
          push_enabled: boolean
          system: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          orders?: boolean
          promos?: boolean
          push_enabled?: boolean
          system?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          orders?: boolean
          promos?: boolean
          push_enabled?: boolean
          system?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          is_read: boolean
          kind: string
          link_url: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          is_read?: boolean
          kind?: string
          link_url?: string
          title: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_read?: boolean
          kind?: string
          link_url?: string
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      order_items: {
        Row: {
          color: string | null
          currency: string
          id: string
          order_id: string
          product_id: string | null
          product_image: string
          product_name: string
          quantity: number
          size: string | null
          unit_price: number
          vendor_city: string
          vendor_id: string | null
          vendor_name: string
          vendor_note: string
          vendor_phone: string
          vendor_status: string
          vendor_updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          currency?: string
          id?: string
          order_id: string
          product_id?: string | null
          product_image?: string
          product_name: string
          quantity?: number
          size?: string | null
          unit_price: number
          vendor_city?: string
          vendor_id?: string | null
          vendor_name?: string
          vendor_note?: string
          vendor_phone?: string
          vendor_status?: string
          vendor_updated_at?: string
        }
        Update: {
          color?: string | null
          currency?: string
          id?: string
          order_id?: string
          product_id?: string | null
          product_image?: string
          product_name?: string
          quantity?: number
          size?: string | null
          unit_price?: number
          vendor_city?: string
          vendor_id?: string | null
          vendor_name?: string
          vendor_note?: string
          vendor_phone?: string
          vendor_status?: string
          vendor_updated_at?: string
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
          {
            foreignKeyName: "order_items_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkout_token?: string | null
          courier_id?: string | null
          created_at?: string
          currency?: string
          delivery_fee?: number
          id?: string
          invoice_number?: string | null
          latitude?: number | null
          longitude?: number | null
          notes?: string
          order_number?: string
          payment_method_code?: string
          payment_status?: string
          shipping_city?: string
          shipping_details?: string
          shipping_district?: string
          shipping_landmark?: string
          shipping_name?: string
          shipping_phone?: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          checkout_token?: string | null
          courier_id?: string | null
          created_at?: string
          currency?: string
          delivery_fee?: number
          id?: string
          invoice_number?: string | null
          latitude?: number | null
          longitude?: number | null
          notes?: string
          order_number?: string
          payment_method_code?: string
          payment_status?: string
          shipping_city?: string
          shipping_details?: string
          shipping_district?: string
          shipping_landmark?: string
          shipping_name?: string
          shipping_phone?: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_courier_id_fkey"
            columns: ["courier_id"]
            isOneToOne: false
            referencedRelation: "couriers"
            referencedColumns: ["id"]
          },
        ]
      }
      pages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_published: boolean
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          account_name: string
          account_number: string
          code: string
          created_at: string
          display_name: string
          id: string
          instructions: string
          is_active: boolean
          kind: string
          requires_receipt: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string
          account_number?: string
          code: string
          created_at?: string
          display_name: string
          id?: string
          instructions?: string
          is_active?: boolean
          kind?: string
          requires_receipt?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          account_name?: string
          account_number?: string
          code?: string
          created_at?: string
          display_name?: string
          id?: string
          instructions?: string
          is_active?: boolean
          kind?: string
          requires_receipt?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      payment_requests: {
        Row: {
          admin_note: string
          amount: number
          created_at: string
          currency: string | null
          id: string
          method_code: string
          order_id: string | null
          purpose: string
          receipt_path: string
          reference: string
          reviewed_at: string | null
          sender_name: string
          sender_phone: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string
          amount: number
          created_at?: string
          currency?: string | null
          id?: string
          method_code: string
          order_id?: string | null
          purpose?: string
          receipt_path?: string
          reference?: string
          reviewed_at?: string | null
          sender_name?: string
          sender_phone?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_note?: string
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          method_code?: string
          order_id?: string | null
          purpose?: string
          receipt_path?: string
          reference?: string
          reviewed_at?: string | null
          sender_name?: string
          sender_phone?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_reviews: {
        Row: {
          comment: string
          created_at: string
          id: string
          is_approved: boolean | null
          product_id: string | null
          rating: number
          user_id: string | null
          user_name: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          product_id?: string | null
          rating: number
          user_id?: string | null
          user_name: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          product_id?: string | null
          rating?: number
          user_id?: string | null
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          badge: string | null
          brand_id: string | null
          brand_slug: string | null
          category_attributes: Json | null
          category_id: string | null
          category_slug: string | null
          city: string
          colors: string[]
          created_at: string
          description: string
          discount_price: number | null
          featured_sort: number
          id: string
          images: string[]
          is_active: boolean
          is_featured: boolean
          is_local: boolean
          is_yemeni_local: boolean | null
          low_stock_threshold: number
          name: string
          offer_end_date: string | null
          old_price: number | null
          origin: string | null
          original_price: number | null
          price: number
          price_sar: number | null
          rating: number
          reviews_count: number
          sales_count: number
          sizes: string[]
          slug: string | null
          sort_order: number | null
          stock_left: number
          supplier_info: Json | null
          total_stock: number
          unit: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          brand_id?: string | null
          brand_slug?: string | null
          category_attributes?: Json | null
          category_id?: string | null
          category_slug?: string | null
          city?: string
          colors?: string[]
          created_at?: string
          description?: string
          discount_price?: number | null
          featured_sort?: number
          id?: string
          images?: string[]
          is_active?: boolean
          is_featured?: boolean
          is_local?: boolean
          is_yemeni_local?: boolean | null
          low_stock_threshold?: number
          name: string
          offer_end_date?: string | null
          old_price?: number | null
          origin?: string | null
          original_price?: number | null
          price: number
          price_sar?: number | null
          rating?: number
          reviews_count?: number
          sales_count?: number
          sizes?: string[]
          slug?: string | null
          sort_order?: number | null
          stock_left?: number
          supplier_info?: Json | null
          total_stock?: number
          unit?: string | null
          vendor_id?: string | null
        }
        Update: {
          badge?: string | null
          brand_id?: string | null
          brand_slug?: string | null
          category_attributes?: Json | null
          category_id?: string | null
          category_slug?: string | null
          city?: string
          colors?: string[]
          created_at?: string
          description?: string
          discount_price?: number | null
          featured_sort?: number
          id?: string
          images?: string[]
          is_active?: boolean
          is_featured?: boolean
          is_local?: boolean
          is_yemeni_local?: boolean | null
          low_stock_threshold?: number
          name?: string
          offer_end_date?: string | null
          old_price?: number | null
          origin?: string | null
          original_price?: number | null
          price?: number
          price_sar?: number | null
          rating?: number
          reviews_count?: number
          sales_count?: number
          sizes?: string[]
          slug?: string | null
          sort_order?: number | null
          stock_left?: number
          supplier_info?: Json | null
          total_stock?: number
          unit?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          accepted_order_policy: boolean
          accepted_terms: boolean
          contact_email: string | null
          created_at: string
          first_name: string
          full_name: string
          id: string
          is_disabled: boolean
          last_name: string
          phone: string | null
          preferred_currency: string
          province: string
          second_name: string
          updated_at: string
          wallet_balance: number
        }
        ComputedFields: never
        Insert: {
          accepted_order_policy?: boolean
          accepted_terms?: boolean
          contact_email?: string | null
          created_at?: string
          first_name?: string
          full_name?: string
          id: string
          is_disabled?: boolean
          last_name?: string
          phone?: string | null
          preferred_currency?: string
          province?: string
          second_name?: string
          updated_at?: string
          wallet_balance?: number
        }
        Update: {
          accepted_order_policy?: boolean
          accepted_terms?: boolean
          contact_email?: string | null
          created_at?: string
          first_name?: string
          full_name?: string
          id?: string
          is_disabled?: boolean
          last_name?: string
          phone?: string | null
          preferred_currency?: string
          province?: string
          second_name?: string
          updated_at?: string
          wallet_balance?: number
        }
        Relationships: []
      }
      reviews: {
        Row: {
          author_name: string
          comment: string
          created_at: string
          id: string
          is_approved: boolean
          product_id: string
          rating: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          comment?: string
          created_at?: string
          id?: string
          is_approved?: boolean
          product_id: string
          rating?: number
          user_id?: string | null
        }
        Update: {
          author_name?: string
          comment?: string
          created_at?: string
          id?: string
          is_approved?: boolean
          product_id?: string
          rating?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          address: string
          announcement_active: boolean
          announcement_link: string
          announcement_text: string
          app_background_url: string
          auth_logo_url: string
          closed_message: string
          created_at: string
          custom_banners_4to1: Json | null
          custom_font_name: string
          custom_font_original_name: string
          custom_font_url: string
          delivery_fee: number
          email: string
          facebook: string
          footer_copyright: string
          footer_note: string
          header_logo_url: string
          id: boolean
          instagram: string
          is_open: boolean
          logo_url: string
          phone: string
          pwa_icon_192_url: string
          pwa_icon_512_url: string
          pwa_icon_url: string
          sar_rate: number
          seo_description: string
          seo_icon_url: string
          seo_name: string
          sidebar_logo_url: string
          splash_background_url: string
          splash_logo_url: string
          store_name: string
          tagline: string
          telegram: string
          theme_colors: NonNullable<Json>
          tiktok: string
          twitter: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          announcement_active?: boolean
          announcement_link?: string
          announcement_text?: string
          app_background_url?: string
          auth_logo_url?: string
          closed_message?: string
          created_at?: string
          custom_banners_4to1?: Json | null
          custom_font_name?: string
          custom_font_original_name?: string
          custom_font_url?: string
          delivery_fee?: number
          email?: string
          facebook?: string
          footer_copyright?: string
          footer_note?: string
          header_logo_url?: string
          id?: boolean
          instagram?: string
          is_open?: boolean
          logo_url?: string
          phone?: string
          pwa_icon_192_url?: string
          pwa_icon_512_url?: string
          pwa_icon_url?: string
          sar_rate?: number
          seo_description?: string
          seo_icon_url?: string
          seo_name?: string
          sidebar_logo_url?: string
          splash_background_url?: string
          splash_logo_url?: string
          store_name?: string
          tagline?: string
          telegram?: string
          theme_colors?: NonNullable<Json>
          tiktok?: string
          twitter?: string
          updated_at?: string
          whatsapp?: string
        }
        Update: {
          address?: string
          announcement_active?: boolean
          announcement_link?: string
          announcement_text?: string
          app_background_url?: string
          auth_logo_url?: string
          closed_message?: string
          created_at?: string
          custom_banners_4to1?: Json | null
          custom_font_name?: string
          custom_font_original_name?: string
          custom_font_url?: string
          delivery_fee?: number
          email?: string
          facebook?: string
          footer_copyright?: string
          footer_note?: string
          header_logo_url?: string
          id?: boolean
          instagram?: string
          is_open?: boolean
          logo_url?: string
          phone?: string
          pwa_icon_192_url?: string
          pwa_icon_512_url?: string
          pwa_icon_url?: string
          sar_rate?: number
          seo_description?: string
          seo_icon_url?: string
          seo_name?: string
          sidebar_logo_url?: string
          splash_background_url?: string
          splash_logo_url?: string
          store_name?: string
          tagline?: string
          telegram?: string
          theme_colors?: NonNullable<Json>
          tiktok?: string
          twitter?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      stories: {
        Row: {
          created_at: string
          created_by: string | null
          duration: number
          expires_at: string | null
          id: string
          image_url: string
          is_active: boolean
          link_url: string | null
          sort_order: number
          starts_at: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          duration?: number
          expires_at?: string | null
          id?: string
          image_url: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          starts_at?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          duration?: number
          expires_at?: string | null
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          starts_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          is_read: boolean
          sender: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender?: string
          thread_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "support_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      support_threads: {
        Row: {
          created_at: string
          id: string
          last_message_at: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_activity_profiles: {
        Row: {
          browser_name: string | null
          created_at: string
          device_type: string | null
          first_visit_at: string | null
          ip_city: string | null
          ip_country: string | null
          ip_region: string | null
          last_active_at: string | null
          last_ip: string | null
          last_path: string | null
          latitude: number | null
          location_accuracy: number | null
          longitude: number | null
          order_location_at: string | null
          order_location_latitude: number | null
          order_location_longitude: number | null
          os_name: string | null
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          browser_name?: string | null
          created_at?: string
          device_type?: string | null
          first_visit_at?: string | null
          ip_city?: string | null
          ip_country?: string | null
          ip_region?: string | null
          last_active_at?: string | null
          last_ip?: string | null
          last_path?: string | null
          latitude?: number | null
          location_accuracy?: number | null
          longitude?: number | null
          order_location_at?: string | null
          order_location_latitude?: number | null
          order_location_longitude?: number | null
          os_name?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          browser_name?: string | null
          created_at?: string
          device_type?: string | null
          first_visit_at?: string | null
          ip_city?: string | null
          ip_country?: string | null
          ip_region?: string | null
          last_active_at?: string | null
          last_ip?: string | null
          last_path?: string | null
          latitude?: number | null
          location_accuracy?: number | null
          longitude?: number | null
          order_location_at?: string | null
          order_location_latitude?: number | null
          order_location_longitude?: number | null
          os_name?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_push_subscriptions: {
        Row: {
          created_at: string | null
          endpoint: string | null
          id: number
          is_active: boolean
          subscription: NonNullable<Json>
          updated_at: string
          user_agent: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          endpoint?: never
          id?: number
          is_active?: boolean
          subscription: NonNullable<Json>
          updated_at?: string
          user_agent?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          endpoint?: never
          id?: number
          is_active?: boolean
          subscription?: NonNullable<Json>
          updated_at?: string
          user_agent?: string
          user_id?: string | null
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
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendors: {
        Row: {
          account_enabled: boolean
          address_details: string | null
          city: string
          cover_image_url: string | null
          created_at: string
          default_currency: string | null
          description: string
          district: string | null
          id: string
          is_active: boolean
          is_verified: boolean
          latitude: number | null
          logo_url: string
          longitude: number | null
          manager_name: string | null
          manager_phone: string | null
          name: string
          owner_name: string | null
          payout_account_number: string | null
          payout_method: string | null
          phone: string
          profile_logo_url: string | null
          store_phone: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_enabled?: boolean
          address_details?: string | null
          city?: string
          cover_image_url?: string | null
          created_at?: string
          default_currency?: string | null
          description?: string
          district?: string | null
          id?: string
          is_active?: boolean
          is_verified?: boolean
          latitude?: number | null
          logo_url?: string
          longitude?: number | null
          manager_name?: string | null
          manager_phone?: string | null
          name: string
          owner_name?: string | null
          payout_account_number?: string | null
          payout_method?: string | null
          phone?: string
          profile_logo_url?: string | null
          store_phone?: string | null
          user_id?: string | null
        }
        Update: {
          account_enabled?: boolean
          address_details?: string | null
          city?: string
          cover_image_url?: string | null
          created_at?: string
          default_currency?: string | null
          description?: string
          district?: string | null
          id?: string
          is_active?: boolean
          is_verified?: boolean
          latitude?: number | null
          logo_url?: string
          longitude?: number | null
          manager_name?: string | null
          manager_phone?: string | null
          name?: string
          owner_name?: string | null
          payout_account_number?: string | null
          payout_method?: string | null
          phone?: string
          profile_logo_url?: string | null
          store_phone?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          balance_after: number
          balance_before: number
          created_at: string
          created_by: string | null
          currency: string | null
          description: string
          id: string
          kind: string
          order_id: string | null
          reason: string | null
          reference_id: string | null
          reference_type: string | null
          transaction_type: string | null
          user_id: string
          wallet_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after?: number
          balance_before?: number
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description?: string
          id?: string
          kind: string
          order_id?: string | null
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          transaction_type?: string | null
          user_id: string
          wallet_id?: string | null
        }
        Update: {
          amount?: number
          balance_after?: number
          balance_before?: number
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description?: string
          id?: string
          kind?: string
          order_id?: string | null
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          transaction_type?: string | null
          user_id?: string
          wallet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          balance: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          currency: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          currency?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wishlists: {
        Row: {
          created_at: string
          id: string
          product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_get_user_account_details: {
        Args: { p_user_id: string }
        Returns: Json
      }
      admin_get_vendor_account_details: {
        Args: { p_vendor_id: string }
        Returns: Json
      }
      admin_list_user_accounts: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_list_vendor_accounts: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_set_vendor_verified: {
        Args: { p_vendor_id: string; p_verified: boolean }
        Returns: {
          account_enabled: boolean
          address_details: string | null
          city: string
          cover_image_url: string | null
          created_at: string
          default_currency: string | null
          description: string
          district: string | null
          id: string
          is_active: boolean
          is_verified: boolean
          latitude: number | null
          logo_url: string
          longitude: number | null
          manager_name: string | null
          manager_phone: string | null
          name: string
          owner_name: string | null
          payout_account_number: string | null
          payout_method: string | null
          phone: string
          profile_logo_url: string | null
          store_phone: string | null
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "vendors"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      admin_update_wallet_balance: {
        Args: {
          p_amount: number
          p_currency: string
          p_mode?: string
          p_reason?: string
          p_user_id?: string
        }
        Returns: {
          balance: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      assign_order_courier_secure: {
        Args: { _courier_id: string; _order_id: string }
        Returns: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      broadcast_notification: {
        Args: { _body: string; _link?: string; _title: string }
        Returns: number
      }
      bytea_to_text: { Args: { data: string }; Returns: string }
      can_transition_order_status: {
        Args: { _from: string; _to: string }
        Returns: boolean
      }
      create_checkout_order: {
        Args: {
          _checkout_token: string
          _delivery_fee: number
          _items: Json
          _latitude?: number
          _longitude?: number
          _needs_payment_request?: boolean
          _notes: string
          _payment_method_code: string
          _payment_status: string
          _receipt_path?: string
          _reference?: string
          _sender_name?: string
          _sender_phone?: string
          _shipping_city: string
          _shipping_details: string
          _shipping_district: string
          _shipping_landmark: string
          _shipping_name: string
          _shipping_phone: string
          _status: Database["public"]["Enums"]["order_status"]
          _subtotal: number
          _total: number
        }
        Returns: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_secure_order: {
        Args: {
          _checkout_token: string
          _delivery_fee?: number
          _items?: Json
          _latitude?: number
          _longitude?: number
          _notes?: string
          _payment_method_code: string
          _shipping_city: string
          _shipping_details: string
          _shipping_district: string
          _shipping_name: string
          _shipping_phone: string
        }
        Returns: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      current_user_has_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: boolean
      }
      ensure_courier_role: { Args: { p_user_id: string }; Returns: boolean }
      ensure_customer_role: { Args: { p_user_id: string }; Returns: boolean }
      ensure_vendor_role: { Args: { p_user_id: string }; Returns: boolean }
      ensure_wallet: {
        Args: { p_currency: string; p_user_id: string }
        Returns: {
          balance: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      http: {
        Args: { request: Database["public"]["CompositeTypes"]["http_request"] }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "http_request"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_delete:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_get:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_head: {
        Args: { uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_header: {
        Args: { field: string; value: string }
        Returns: Database["public"]["CompositeTypes"]["http_header"]
        SetofOptions: {
          from: "*"
          to: "http_header"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_list_curlopt: {
        Args: Record<PropertyKey, never>
        Returns: {
          curlopt: string
          value: string
        }[]
      }
      http_patch: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_post:
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_put: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_reset_curlopt: { Args: Record<PropertyKey, never>; Returns: boolean }
      http_set_curlopt: {
        Args: { curlopt: string; value: string }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_courier: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_current_user_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_current_user_courier: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_current_user_customer: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_current_user_vendor: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_vendor: { Args: Record<PropertyKey, never>; Returns: boolean }
      issue_invoice_for_order: {
        Args: { _order_id: string }
        Returns: {
          id: string
          invoice_number: string
          issued_at: string
          order_id: string
          snapshot: NonNullable<Json>
        }
        SetofOptions: {
          from: "*"
          to: "invoices"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      merchant_order_list: {
        Args: { p_limit?: number; p_offset?: number }
        Returns: Json
      }
      pay_order_from_wallet: { Args: { _order_id: string }; Returns: undefined }
      register_vendor_account: {
        Args: {
          p_accepted_terms: boolean
          p_address_details: string
          p_city: string
          p_contact_email: string
          p_default_currency: string
          p_description: string
          p_district: string
          p_first_name: string
          p_last_name: string
          p_latitude: number
          p_logo_url: string
          p_longitude: number
          p_manager_name: string
          p_manager_phone: string
          p_owner_name: string
          p_payout_account_number: string
          p_payout_method: string
          p_phone: string
          p_province: string
          p_second_name: string
          p_store_name: string
          p_store_phone: string
        }
        Returns: {
          account_enabled: boolean
          address_details: string | null
          city: string
          cover_image_url: string | null
          created_at: string
          default_currency: string | null
          description: string
          district: string | null
          id: string
          is_active: boolean
          is_verified: boolean
          latitude: number | null
          logo_url: string
          longitude: number | null
          manager_name: string | null
          manager_phone: string | null
          name: string
          owner_name: string | null
          payout_account_number: string | null
          payout_method: string | null
          phone: string
          profile_logo_url: string | null
          store_phone: string | null
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "vendors"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_payment_request: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
      set_product_stock: {
        Args: { _product_id: string; _total_stock: number }
        Returns: {
          badge: string | null
          brand_id: string | null
          brand_slug: string | null
          category_attributes: Json | null
          category_id: string | null
          category_slug: string | null
          city: string
          colors: string[]
          created_at: string
          description: string
          discount_price: number | null
          featured_sort: number
          id: string
          images: string[]
          is_active: boolean
          is_featured: boolean
          is_local: boolean
          is_yemeni_local: boolean | null
          low_stock_threshold: number
          name: string
          offer_end_date: string | null
          old_price: number | null
          origin: string | null
          original_price: number | null
          price: number
          price_sar: number | null
          rating: number
          reviews_count: number
          sales_count: number
          sizes: string[]
          slug: string | null
          sort_order: number | null
          stock_left: number
          supplier_info: Json | null
          total_stock: number
          unit: string | null
          vendor_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "products"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      text_to_bytea: { Args: { data: string }; Returns: string }
      update_courier_order_status_secure: {
        Args: { _new_status: string; _order_id: string }
        Returns: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_order_status_secure: {
        Args: { _new_status: string; _order_id: string }
        Returns: {
          checkout_token: string | null
          courier_id: string | null
          created_at: string
          currency: string
          delivery_fee: number
          id: string
          invoice_number: string | null
          latitude: number | null
          longitude: number | null
          notes: string
          order_number: string
          payment_method_code: string
          payment_status: string
          shipping_city: string
          shipping_details: string
          shipping_district: string
          shipping_landmark: string
          shipping_name: string
          shipping_phone: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_vendor_branding: {
        Args: { p_field: string; p_url: string; p_vendor_id: string }
        Returns: {
          account_enabled: boolean
          address_details: string | null
          city: string
          cover_image_url: string | null
          created_at: string
          default_currency: string | null
          description: string
          district: string | null
          id: string
          is_active: boolean
          is_verified: boolean
          latitude: number | null
          logo_url: string
          longitude: number | null
          manager_name: string | null
          manager_phone: string | null
          name: string
          owner_name: string | null
          payout_account_number: string | null
          payout_method: string | null
          phone: string
          profile_logo_url: string | null
          store_phone: string | null
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "vendors"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_vendor_order_item_status: {
        Args: { p_note?: string; p_order_item_id: string; p_status: string }
        Returns: undefined
      }
      urlencode:
        | { Args: { data: Json }; Returns: string }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
      validate_checkout_product: {
        Args: { _product_id: string; _quantity: number }
        Returns: {
          badge: string | null
          brand_id: string | null
          brand_slug: string | null
          category_attributes: Json | null
          category_id: string | null
          category_slug: string | null
          city: string
          colors: string[]
          created_at: string
          description: string
          discount_price: number | null
          featured_sort: number
          id: string
          images: string[]
          is_active: boolean
          is_featured: boolean
          is_local: boolean
          is_yemeni_local: boolean | null
          low_stock_threshold: number
          name: string
          offer_end_date: string | null
          old_price: number | null
          origin: string | null
          original_price: number | null
          price: number
          price_sar: number | null
          rating: number
          reviews_count: number
          sales_count: number
          sizes: string[]
          slug: string | null
          sort_order: number | null
          stock_left: number
          supplier_info: Json | null
          total_stock: number
          unit: string | null
          vendor_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "products"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "customer" | "vendor" | "admin" | "courier"
      order_status:
        | "pending"
        | "awaiting_payment"
        | "confirmed"
        | "processing"
        | "shipped"
        | "delivered"
        | "cancelled"
    }
    CompositeTypes: {
      http_header: {
        field: string | null
        value: string | null
      }
      http_request: {
        method: unknown
        uri: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content_type: string | null
        content: string | null
      }
      http_response: {
        status: number | null
        content_type: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content: string | null
      }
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
      app_role: ["customer", "vendor", "admin", "courier"],
      order_status: [
        "pending",
        "awaiting_payment",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ],
    },
  },
} as const
