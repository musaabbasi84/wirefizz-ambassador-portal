import { ResetPasswordForm } from '@/components/auth/reset-password-form';
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|undefined>>}){const q=await searchParams;return <div><h2 className="text-3xl font-black">Choose a new password</h2><ResetPasswordForm token={q.token||''}/></div>}
