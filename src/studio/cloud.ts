import {createClient} from '@supabase/supabase-js'
export const cloud=createClient('https://jwlklgawzpgtmypdgkce.supabase.co','sb_publishable_6ok6Moez7MzKl5OyumPuiQ_84HR-iK-',{auth:{flowType:'pkce',detectSessionInUrl:true}})
