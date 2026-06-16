import Link from 'next/link'
import { useUser } from '@clerk/nextjs'

export default function Home() {
  const { isSignedIn } = useUser()
  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg,#1E3A8A,#2E75B6)', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'20px'}}>
      <div>
        <div style={{fontSize:'60px', marginBottom:'10px'}}>⚡</div>
        <h1 style={{color:'white', fontSize:'52px', fontWeight:'900', margin:'0 0 16px'}}>FreeLink</h1>
        <p style={{color:'rgba(255,255,255,0.8)', fontSize:'20px', marginBottom:'40px', maxWidth:'500px'}}>
          La plateforme qui connecte entreprises et freelancers par matching intelligent
        </p>
        <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap'}}>
          {isSignedIn ? (
            <Link href="/dashboard" style={{background:'white', color:'#1E3A8A', padding:'16px 36px', borderRadius:'12px', fontWeight:'bold', fontSize:'16px', textDecoration:'none'}}>
              Mon dashboard →
            </Link>
          ) : (
            <>
              <Link href="/sign-up" style={{background:'white', color:'#1E3A8A', padding:'16px 36px', borderRadius:'12px', fontWeight:'bold', fontSize:'16px', textDecoration:'none'}}>
                Commencer gratuitement →
              </Link>
              <Link href="/sign-in" style={{background:'rgba(255,255,255,0.15)', color:'white', padding:'16px 36px', borderRadius:'12px', fontWeight:'bold', fontSize:'16px', textDecoration:'none', border:'2px solid rgba(255,255,255,0.3)'}}>
                Se connecter
              </Link>
            </>
          )}
        </div>
        <div style={{display:'flex', gap:'30px', justifyContent:'center', marginTop:'50px'}}>
          {['Matching intelligent','Paiements securises','Contrats integres'].map(f => (
            <div key={f} style={{color:'rgba(255,255,255,0.7)', fontSize:'14px'}}>✓ {f}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
