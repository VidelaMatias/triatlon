import Header from '@/components/header/header'
import '../app/globals.scss'
import Footer from '@/components/footer/footer'

export default function Calendar() {
    return (
      <>
      <Header />
      <div className="p-5 lg:p-20">
        <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Calendario</h1>
       
      </div>
      <Footer />
    </>
    )
  }
  