
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, LineChart, MessageSquare } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleReportClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const report = localStorage.getItem('attachmentReport');
    if (report) {
      const reportData = encodeURIComponent(report);
      router.push(`/report?data=${reportData}`);
    } else {
      // If no report, go to quiz first
      router.push('/quiz');
    }
  };

  const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      title: 'Ikuti Kuis',
      description: 'Temukan gaya kelekatan Anda dengan menjawab serangkaian pertanyaan mendalam.',
      href: '/quiz',
      onClick: undefined,
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 text-center bg-gradient-to-b from-background to-secondary">
        <div className="container z-10 relative">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Pahami Koneksi Anda.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            AttachWise menggunakan AI untuk memberikan wawasan pribadi yang mendalam tentang gaya kelekatan Anda. Temukan cara Anda terhubung dengan orang lain dan belajar membangun hubungan yang lebih sehat.
          </p>
          <Link href="/quiz">
            <Button size="lg">
              Mulai Kuis Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container flex justify-center">
            <Link 
              href="/quiz" 
              className="block h-full max-w-sm w-full"
            >
              <Card className="h-full transform transition-transform hover:-translate-y-2 hover:shadow-xl text-center">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Ikuti Kuis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Temukan gaya kelekatan Anda dengan menjawab serangkaian pertanyaan mendalam.</p>
                </CardContent>
              </Card>
            </Link>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Bagaimana Cara Kerjanya?</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Kuis kami menyajikan serangkaian pernyataan reflektif tentang hubungan. Berdasarkan tanggapan Anda, sistem kami menghitung skor kelekatan dasar Anda. Kemudian, AI canggih kami menganalisis pola unik dalam jawaban Anda untuk menghasilkan laporan yang dipersonalisasi yang mengungkapkan gaya kelekatan dominan Anda, kecenderungan sekunder apa pun, dan memberi Anda saran yang dibuat khusus untuk pertumbuhan pribadi.
                </p>
                <div className="mt-8">
                  <Link href="/quiz">
                    <Button variant="outline">Temukan Gaya Anda</Button>
                  </Link>
                </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
