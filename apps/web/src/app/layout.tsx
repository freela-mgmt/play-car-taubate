import '../../../../packages/design-system/styles.css'
import Script from 'next/script'
export const metadata={alternates:{canonical:'https://freela-mgmt.github.io/play-car-taubate/'},title:'Play Car | Oficina mecânica em Taubaté',description:'Manutenção e reparos mecânicos no Jardim Julieta, em Taubaté. Confira o horário, trace a rota e entre em contato com a Play Car.',robots:{index:false,follow:false},icons:{icon:'/play-car-taubate/icon.svg'}}
export default function Root({children}:{children:React.ReactNode}) {
 return <html lang="pt-BR"><head>
 <link rel="preload" href="/play-car-taubate/media/font2.ttf" as="font" type="font/ttf" crossOrigin="anonymous"/>
 <style>{['Space Mono','Space Mono','Syncopate'].map((name,i)=>`@font-face{font-family:'${name}';font-weight:${i?700:400};font-display:swap;src:url('/play-car-taubate/media/font${i}.ttf') format('truetype')}`).join('')}</style>
 </head><body><Script src="/play-car-taubate/media/ignition.js" strategy="beforeInteractive"/>{children}</body></html>
}
