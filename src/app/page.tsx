import ParticlesBackground from "@/components/background";
import Footer from "@/components/footer";
import MeshBackground from "@/components/mesh";
import Navbar from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-row justify-center bg-gradient-to-tl from-[#f5d2d2] via-[rgb(209,224,234)] to-[#e3c7ce] w-screen">
    <ParticlesBackground />
    <MeshBackground />
    <div className="font-sans text-xs md:text-base sm:text-sm flex flex-col items-center min-h-screen max-w-screen px-6 z-10">
      {/* Navigation */}
      <Navbar />

      <div className="my-3 lg:my-4"></div>

      <pre className="flex font-press tracking-wider text-4xl sm:text-5xl my-6 text-wrap text-center text-red-600">{`interfaces`}</pre>
      <pre className="flex font-hand tracking-wider text-4xl sm:text-5xl mb-12 text-wrap text-center text-gray-600">{`Biggest South Asian Conference to ever happen!`}</pre>

      {/* Event Info */}
      <div className="flex flex-row gap-6">
        <div className="flex flex-wrap border-2 border-gray-500 px-2 py-2">
          <Image src={"/interfaces.png"} 
          alt={"Atattva Jnana"}
          width={400}
          height={400}></Image>
        </div>
        <Link className="flex flex-row border-2 items-center max-w-[200px] border-gray-700 bg-neutral-200 px-6 py-2 
        hover:text-cyan-700 hover:shadow-xl hover:shadow-teal-800 hover:border-cyan-700 hover:bg-cyan-100 transition-all duration-200
        text-center text-gray-700 font-hand text-xl tracking-wider" 
        href="https://lu.ma/2g8xznmg">
            <pre className="font-press text-sm sm:text-2xl text-center text-wrap">{`CHECK\n\nOUT\n\nON\n\nLUMA`}</pre>
            <div className=""/>
        </Link>
      </div>
      
      <div className="my-6 lg:my-8"></div>

      <pre className="flex font-hand tracking-wider text-4xl sm:text-5xl my-6 text-wrap text-center text-cyan-700">
      {`Industry's Top Leaders are here!`}</pre>

      <div className="my-3 lg:my-4"></div>


      <div className="flex flex-wrap lg:flex-row justify-evenly w-full gap-6">
        <div>
          <div className="flex flex-wrap border-2 border-gray-500 px-2 py-2">
            <Image src={"/Vitalik_Buterin_TechCrunch_London_2015.jpg"} 
            alt={"Atattva Jnana"}
            width={300}
            height={300}></Image>
          </div>
          <Link href="https://x.com/VitalikButerin/">
          <pre className="flex flex-wrap justify-center border-2 border-gray-500 hover:bg-amber-50 px-2 py-2
          font-hand tracking-wider text-3xl sm:text-4xl my-6 text-wrap text-gray-700">
            {`Vitalik Buterin`}
          </pre>
          </Link>
        </div>

        <div>
          <div className="flex flex-wrap border-2 border-gray-500 px-2 py-2">
            <Image src={"/Austin_Griffith_Cropped.jpg"} 
            alt={"Atattva Jnana"}
            width={300}
            height={200}></Image>
          </div>
          <Link href="https://x.com/austingriffith/">
          <pre className="flex flex-wrap justify-center border-2 border-gray-500 hover:bg-amber-50 px-2 py-2
          font-hand tracking-wider text-3xl sm:text-4xl my-6 text-wrap text-gray-700">
            {`Austin Griffith`}
          </pre>
          </Link>
        </div>
      </div>

      <div className="my-6 lg:my-8"></div>

      <pre className="flex flex-wrap justify-center border-2 border-amber-500  px-7 py-7
          font-hand tracking-wider text-3xl sm:text-4xl my-6 text-wrap text-center text-amber-900">
      {`Ethereum isn't just tech. It's research, it's community, it's real-world impact.

That's why we're bringing back interfaces 2025 at IIT Delhi.

The focus is Academia x Industry x Ethereum
`}</pre>

      <div className="my-6 lg:my-8"></div>

      <div className="flex md:flex-row flex-col w-full justify-evenly items-center border-2 border-gray-500 px-4 py-4 gap-4">
        <div className="flex flex-col items-center">
          <pre className="flex font-hand tracking-wider text-4xl sm:text-5xl text-wrap text-center text-gray-900">{`SCHEDULE`}</pre>
          <pre className="flex font-hand tracking-wider text-2xl sm:text-3xl mt-4 text-wrap text-center text-gray-600">{`10:30 AM to 6 PM\n on \nSep 24, 2025`}</pre>
          <div className="my-2 lg:my-3"></div>
        </div>
        <div className="md:h-full bg-gray-500 md:w-0.5 w-full h-0.5"/>
        <div className="flex flex-col items-center">
          <pre className="flex font-hand tracking-wider text-4xl sm:text-5xl text-wrap text-center text-gray-900">{`VENUE`}</pre>
          <pre className="flex font-hand tracking-wider text-2xl sm:text-3xl mt-4 text-wrap text-center text-gray-600">{`Indian Institute Of Technology Delhi (IIT Delhi)`}</pre>
          <pre className="flex font-hand tracking-wider text-xl sm:text-2xl mt-4 text-wrap text-center text-gray-600">{`IIT Campus, Hauz Khas, New Delhi, Delhi 110016, India`}</pre>
          <div className="my-3 lg:my-4"></div>
          {/* <iframe src="https://www.google.com/maps/search/?api=1&query=Indian%20Institute%20Of%20Technology%20Delhi%20%28IIT%20Delhi%29&query_place_id=ChIJtV8FufYdDTkRwKMeayYLwYE"></iframe> */}
        </div>
      </div>

      <div className="my-6 lg:my-10"></div>

      {/* Day 1 */}
      <pre className="flex font-press tracking-wider text-3xl sm:text-4xl my-6 text-wrap text-center text-cyan-700">PROGRAMME</pre>
      <div className="my-3 lg:my-4"></div>
      <table className="table-auto w-full border-collapse border-2 border-gray-500 text-gray-700">
        <thead className="text-lg sm:text-xl text-gray-950">
          <tr>
            <th className="border-2 py-4 px-4">Time</th>
            <th className="border-2">Topic</th>
            <th className="border-2">Type</th>
            <th className="border-2">Speaker</th>
          </tr>
        </thead>
        <tbody className="text-sm sm:text-lg">
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`10:30 AM\n-\n10:40 AM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Opening Ceremony</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`10:40 AM\n-\n11:00 AM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Ethereum x India Use cases</td>
            <td className="border-2  px-2 py-2 text-center">Fireside</td>
            <td className="border-2  px-2 py-2 text-center">Aishwary</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`11:00 AM\n-\n11:30 AM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Founders Journey in ETH</td>
            <td className="border-2  px-2 py-2 text-center">Panel</td>
            <td className="border-2  px-2 py-2 text-center">Abhimanyu, Harsh Rajat</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`11:30 AM\n-\n12:00 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Paranoia is the pill</td>
            <td className="border-2  px-2 py-2 text-center">Panel</td>
            <td className="border-2  px-2 py-2 text-center">Viraz, Rahul Saxena, Smit, Anto</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`12:00 PM\n-\n12:20 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Scaling Liquid Staking and Restaking</td>
            <td className="border-2  px-2 py-2 text-center">Talk</td>
            <td className="border-2  px-2 py-2 text-center">Bharath - ChainLink</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`12:20 PM\n-\n12:40 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">ZK+/Privacy</td>
            <td className="border-2  px-2 py-2 text-center">Talk/Fireside</td>
            <td className="border-2  px-2 py-2 text-center">Abix+, Remi+, Ian</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`12:40 PM\n-\n01:00 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">AI x Public Goods</td>
            <td className="border-2  px-2 py-2 text-center">Talk</td>
            <td className="border-2  px-2 py-2 text-center">Devansh - EF</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`01:00 PM\n-\n02:00 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Lunch</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`02:00 PM\n-\n02:40 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Ethereum x Academia</td>
            <td className="border-2  px-2 py-2 text-center">Talk</td>
            <td className="border-2  px-2 py-2 text-center">Vitalik</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`02:40 PM\n-\n03:30 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Train the trainers</td>
            <td className="border-2  px-2 py-2 text-center">Workshop</td>
            <td className="border-2  px-2 py-2 text-center">Austin</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`03:30 PM\n-\n03:50 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Internet Capital Markets</td>
            <td className="border-2  px-2 py-2 text-center">Fireside</td>
            <td className="border-2  px-2 py-2 text-center">Srijan - Noice</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`03:50 PM\n-\n04:30 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Students Journey in Ethereum</td>
            <td className="border-2  px-2 py-2 text-center">Panel</td>
            <td className="border-2  px-2 py-2 text-center">apoorv, gautam, austin</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`04:30 PM\n-\n04:50 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Snacks</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`04:50 PM\n-\n05:20 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Rollup the Sleeves</td>
            <td className="border-2  px-2 py-2 text-center">Talk</td>
            <td className="border-2  px-2 py-2 text-center">Prabal - Avail</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`05:20 PM\n-\n05:40 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Decentralised Cloud</td>
            <td className="border-2  px-2 py-2 text-center">Talk</td>
            <td className="border-2  px-2 py-2 text-center">Anto - Eigenlayer</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`05:40 PM\n-\n06:00 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Perpetuals</td>
            <td className="border-2  px-2 py-2 text-center">Fireside</td>
            <td className="border-2  px-2 py-2 text-center">Gautam - PolynomialFi</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`06:00 PM\n-\n06:30 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Block Train Demos</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
          </tr>
          <tr>
            <td className="border-2  px-2 py-2 text-center">
              <pre className="text-center font-sans">{`06:30 PM\n-\n06:45 PM`}</pre>
            </td>
            <td className="border-2  px-2 py-2 text-center">Closing Ceremony</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
            <td className="border-2  px-2 py-2 text-center">—</td>
          </tr>
        </tbody>

      </table>

    <div className="my-6 lg:my-10"></div>

    {/* Footer */}
    <Footer />
    </div>
    </div>
  );
} 