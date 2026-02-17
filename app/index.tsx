import { Href, Redirect } from 'expo-router'

export default function Index() {
  console.log('Rendering app/index.tsx, redirecting to /(home)')
  return <Redirect href={'/(home)' as Href} />
}
