import Link from 'next/link'

export default function Home() {
  return (
    <div style={{padding:20}}>
      <h1>Welcome</h1>
      <p>Go to <Link href="/calculator"><a>Calculator</a></Link></p>
    </div>
  )
}
