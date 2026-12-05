import React, { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import {
  BookOutlined,
  CheckCircleFilled,
  DownloadOutlined,
  EyeOutlined,
  FireOutlined,
  LockOutlined,
  MailOutlined,
  MobileOutlined,
  SafetyCertificateFilled,
  SafetyCertificateOutlined,
  ShareAltOutlined,
  StarFilled,
  ThunderboltFilled,
  ThunderboltOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Button, Card, Col, Collapse, Row, Tag, Typography, notification } from 'antd'
import { SeoHead } from '../../shared/components/site/SeoHead'
import { RazorpayCheckout } from '../../shared/components/payment/RazorpayCheckout'
import { isBookOwned, getDownloadToken } from '../../shared/lib/userPurchases'
import { useUser } from '@clerk/clerk-react'
import { API_URL } from '../../shared/lib/api'

const { Title, Text, Paragraph } = Typography

interface BookMeta {
  id: string
  canonicalSlug: string
  aliases: string[]
  title: string
  subtitle: string
  gujaratiTitle: string
  price: number
  totalPages: number
  badge: string
  coverImage: string
  samplePdf: string
  description: string
  longDescription: string[]
  pillars: { title: string; desc: string }[]
  chapters: { title: string; subtitle: string; summary: string }[]
  faqs: { q: string; a: string }[]
  reviews: { name: string; role: string; comment: string; rating: number }[]
}

const BOOKS_DATA: Record<string, BookMeta> = {
  'jivan-jitvu-che': {
    id: 'jivan-jitvu-che',
    canonicalSlug: 'jivan-jitvu-che',
    aliases: ['jivan-jitvu-che-to-parivar-thi-sharu-karo'],
    title: 'Jivan Jitvu Che To Parivar Thi Sharu Karo',
    gujaratiTitle: 'જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો',
    subtitle: 'A 276-Page Master Handbook on Family Harmony, Youth Guidance & Emotional Strength',
    price: 199,
    totalPages: 276,
    badge: '12 LIFE LESSONS FOR EVERY FAMILY',
    coverImage: '/books/images/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Gujarati.png',
    samplePdf: '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf',
    description:
      'વિદ્યાર્થી, માતા-પિતા અને દરેક પરિવાર માટે જીવન બદલતા ૧૨ પાઠ. આ પુસ્તક પરિવારમાં શાંતિ, સંવાદ અને મજબૂત સંબંધો સ્થાપિત કરવાની માસ્ટર બ્લૂપ્રિન્ટ છે.',
    longDescription: [
      'આજના ઝડપી અને સોશિયલ મીડિયાના યુગમાં દરેક પરિવાર સામે સૌથી મોટો પડકાર સંવાદનો અભાવ છે. એક જ ઘરમાં રહેતા પરિવારના સભ્યો મોબાઈલની દુનિયામાં ખોવાઈ ગયા છે.',
      'મનીષ વાઘાસિયા દ્વારા વર્ષોના માર્ગદર્શન અને સેમિનાર્સના અનુભવથી લખાયેલું આ પુસ્તક ૨૭૬ પૃષ્ઠોમાં પરિવારનું સાચું મૂલ્ય, પેરેન્ટિંગ માસ્ટરી અને કૌટુંબિક શાંતિના વ્યવહારુ નિયમો આપે છે.',
      'આ પુસ્તક વાંચ્યા પછી તમારા ઘરમાં દરરોજનો વિવાદ શાંત થશે, બાળકો સાથેનો સંબંધ મધુર બનશે અને સમગ્ર પરિવાર એક સંગઠિત તાકાત બનીને ઉભરશે.',
    ],
    pillars: [
      {
        title: 'ડિજિટલ ડિટોક્સ અને સંવાદ',
        desc: 'સ્ક્રીન વ્યસનમાંથી મુક્ત થઈ પરિવારના સભ્યો વચ્ચે દિલથી દિલનો સંવાદ સ્થાપવાની કળા.',
      },
      {
        title: 'સંસ્કાર વિરુદ્ધ માર્ક્સનું દબાણ',
        desc: 'બાળકો પર પરીક્ષાના દબાણને બદલે તેમના આત્મવિશ્વાસ અને માનસિક સ્વાસ્થ્યને મજબૂત બનાવવાની ચાવી.',
      },
      {
        title: 'પિતા-પુત્ર અને સાસુ-વહુ સંબંધો',
        desc: 'પેઢીઓના અંતર (Generation Gap) અને ગેરસમજણોને દૂર કરી પરસ્પર આદર વધારવાના ઉપાયો.',
      },
      {
        title: '૨૧ દિવસનો પરિવાર પડકાર',
        desc: 'રોજિંદા જીવનમાં લાગુ પાડી શકાય તેવા ૨૧ પ્રેક્ટિકલ નિયમો જે તમારા ઘરનું વાતાવરણ બદલી નાખશે.',
      },
    ],
    chapters: [
      {
        title: 'પ્રકરણ ૧: પરિવારનું સાચું સ્થાન અને આપણી જવાબદારી',
        subtitle: 'જીવનની ખરી સફળતા પરિવારના મુસ્કુરાતા ચહેરામાં છે',
        summary: 'પૈસા અને સ્ટેટસની દોડધામ વચ્ચે સાચી શાંતિ ક્યાં મળે છે તેની પ્રેરણાદાયી સમજૂતી.',
      },
      {
        title: 'પ્રકરણ ૨: ડિજિટલ ડિટોક્સ અને કૌટુંબિક સંવાદ',
        subtitle: 'સ્ક્રીનમાંથી બહાર નીકળી સંબંધોને જીવંત બનાવો',
        summary: 'ઘરમાં નો-મોબાઈલ ઝોન કેળવીને આંતરિક પ્રેમ અને એકતા કેવી રીતે વધારવી.',
      },
      {
        title: 'પ્રકરણ ૩: બાળકનું મન અને પેરેન્ટિંગ માસ્ટરી',
        subtitle: 'સરખામણી બંધ કરો, બાળકની વિશિષ્ટતાને ઓળખો',
        summary: 'માર્ક્સ કરતાં બાળકના સંસ્કાર અને માનસિક ઘડતર પર ધ્યાન કેન્દ્રિત કરવાના નિયમો.',
      },
      {
        title: 'પ્રકરણ ૪: ૨૧ દિવસનો પરિવાર પરિવર્તન પડકાર',
        subtitle: 'આદતો બદલો, પરિવારનું ભવિષ્ય ઉજ્જવળ બનાવો',
        summary: 'દૈનિક ૨૧ સરળ સંકલ્પો જે તમારા ઘરને સુખ-શાંતિનું મંદિર બનાવશે.',
      },
      {
        title: 'પ્રકરણ ૫: ગુસ્સો અને અહંકાર પર વિજય',
        subtitle: 'ક્ષમા અને સમજણ દ્વારા તૂટતા સંબંધોને બચાવો',
        summary: 'સંબંધોમાં ગુસ્સાની ક્ષણે શાંત રહેવાની વ્યવહારુ ટેકનિક્સ.',
      },
    ],
    faqs: [
      {
        q: 'પુસ્તક ખરીદ્યા પછી મને કેવી રીતે મળશે? (How will I receive the book?)',
        a: 'પેમેન્ટ સફળ થતાં જ તમારી સ્ક્રીન પર તુરંત "Download Master PDF" નું બટન આવી જશે. આ ઉપરાંત તમારા આપેલા ઈમેલ અને વોટ્સએપ પર પણ પુસ્તકની ડાઉનલોડ લિંક મોકલી દેવામાં આવે છે.',
      },
      {
        q: 'શું હું આ પુસ્તક મોબાઈલ અને લેપટોપમાં વાંચી શકું?',
        a: 'હા! આ પુસ્તક ઉચ્ચ ગુણવત્તાવાળી પીડીએફ (High-Res PDF) ફોર્મેટમાં છે જેને તમે કોઈપણ સ્માર્ટફોન, આઈફોન, ટેબ્લેટ કે લેપટોપમાં સરળતાથી વાંચી શકો છો.',
      },
      {
        q: 'પેમેન્ટ કરવાની કઈ પદ્ધતિઓ ઉપલબ્ધ છે?',
        a: 'તમે Google Pay, PhonePe, Paytm, BHIM UPI, ડેબિટ કાર્ડ, ક્રેડિટ કાર્ડ અથવા નેટ બેંકિંગ દ્વારા સુરક્ષિત રીતે પેમેન્ટ કરી શકો છો.',
      },
      {
        q: 'જો ડાઉનલોડ કરવામાં કોઈ સમસ્યા આવે તો?',
        a: 'અમારી સપોર્ટ ટીમ ૨૪ કલાકમાં સહાય પૂરી પાડે છે. તમે અમને સીધા manishvaghasiya.tech@gmail.com પર સંપર્ક કરી શકો છો.',
      },
    ],
    reviews: [
      {
        name: 'કિશોરભાઈ પટેલ',
        role: 'વાલી, અમદાવાદ',
        comment:
          'આ પુસ્તકે મારા અને મારા દીકરા વચ્ચેનો ૧૦ વર્ષ જૂનો સંવાદનો અંતર પૂરી દીધો. દરેક માતા-પિતાએ આ પુસ્તક જરૂર વાંચવું જોઈએ.',
        rating: 5,
      },
      {
        name: 'ભાવિશાબેન શાહ',
        role: 'શિક્ષિકા, સુરત',
        comment:
          'મનીષભાઈના શબ્દો હૃદયને સ્પર્શી જાય તેવા છે. ડિજિટલ ડિટોક્સ વાળું પ્રકરણ અદ્ભુત છે!',
        rating: 5,
      },
    ],
  },
  'man-haryu-to-badhu-haryu': {
    id: 'man-haryu-to-badhu-haryu',
    canonicalSlug: 'man-haryu-to-badhu-haryu',
    aliases: ['man-haryu'],
    title: 'Man Haryu To Badhu Haryu',
    gujaratiTitle: 'મન હાર્યું તો બધું હાર્યું',
    subtitle: 'A 150-Page Master Guide to Mental Toughness, Confidence & Conquering Overthinking',
    price: 199,
    totalPages: 150,
    badge: 'MINDSET & CONFIDENCE MASTER',
    coverImage: '/books/images/Man-Haryu-To-Badhu-Haryu_Gujarati_Master.png',
    samplePdf: '/books/pdf/Man-Haryu-To-Badhu-Haryu_Sample_Preview.pdf',
    description:
      'માનસિક મજબૂતી, અડગ આત્મવિશ્વાસ અને પડકારો સામે હિંમત રાખવાનું માસ્ટર ગાઇડ. ઓવરથિંકિંગ અને નિષ્ફળતાના ડરમાંથી મુક્તિ મેળવવાની શક્તિશાળી બ્લૂપ્રિન્ટ.',
    longDescription: [
      'જીવનમાં મોટાભાગના લોકો બહારના પડકારોથી નહીં, પરંતુ અંદરના નકારાત્મક વિચારો અને ઓવરથિંકિંગથી હારી જાય છે. જ્યારે મન હારી જાય ત્યારે સમગ્ર સામર્થ્ય નિષ્ફળ નીવડે છે.',
      'મનીષ વાઘાસિયાનું આ પુસ્તક વિદ્યાર્થીઓ, યુવાનો અને મુશ્કેલ પરિસ્થિતિમાંથી પસાર થતી દરેક વ્યક્તિ માટે માનસિક કવચ સમાન છે.',
      'આ પુસ્તક તમને શીખવશે કે નિષ્ફળતા પછી કેવી રીતે બમણા જોશથી ઊભા થવું, ચિંતાઓને ક્રિયામાં કેવી રીતે ફેરવવી અને અડગ આત્મવિશ્વાસ કેવી રીતે કેળવવો.',
    ],
    pillars: [
      {
        title: 'ઓવરથિંકિંગમાંથી મુક્તિ',
        desc: 'અતિશય વિચાર અને ચિંતાના ચક્રવ્યૂહને તોડી વર્તમાન ક્ષણમાં એક્શન લેવાની કળા.',
      },
      {
        title: 'નિષ્ફળતામાંથી પુનઃનિર્માણ',
        desc: 'પરીક્ષા કે બિઝનેસમાં આવેલી હારને પૂર્ણવિરામ નહીં પરંતુ સફળતાનું પગથિયું બનાવવાની પદ્ધતિ.',
      },
      {
        title: 'અડગ આત્મવિશ્વાસ',
        desc: 'લોકો શું કહેશે તેના ડરથી મુક્ત થઈ પોતાની ક્ષમતા પર ૧૦૦% વિશ્વાસ રાખવાની ટેવ.',
      },
      {
        title: '૩૦ દિવસનો માઇન્ડસેટ બ્લૂપ્રિન્ટ',
        desc: 'રોજિંદા જીવનમાં સકારાત્મક ઉર્જા જાળવી રાખવા માટેનો પ્રેક્ટિકલ રૂટિન પ્લાન.',
      },
    ],
    chapters: [
      {
        title: 'પ્રકરણ ૧: આંતરિક શક્તિ અને મનનો કાબૂ',
        subtitle: 'મન જો જીતી ગયા તો આખી દુનિયા તમારી છે',
        summary: 'વિચારો પર કાબૂ મેળવી પરિસ્થિતિ સામે અડગ રહેવાના નિયમો.',
      },
      {
        title: 'પ્રકરણ ૨: નિષ્ફળતામાંથી પુનઃનિર્માણ',
        subtitle: 'દરેક હાર એ જીતનો પહેલો પાઠ છે',
        summary: 'નિરાશાના અંધકારમાંથી આશાનો દીવો પ્રગટાવવાની પ્રેરક વાર્તાઓ.',
      },
      {
        title: 'પ્રકરણ ૩: લોકો શું કહેશે તેનો ડર દૂર કરો',
        subtitle: 'તમારી જિંદગીનો નિર્ણય તમારા હાથમાં છે',
        summary: 'સામાજિક દબાણ અને સરખામણીમાંથી મુક્ત થઈ સ્વતંત્ર નિર્ણય લેવાની શક્તિ.',
      },
      {
        title: 'પ્રકરણ ૪: વિદ્યાર્થીઓ માટે ફોકસ અને એકાગ્રતા',
        subtitle: 'પરીક્ષાના ડરને ઉત્સાહમાં ફેરવો',
        summary: 'અભ્યાસમાં આળસ અને પ્રોક્રાસ્ટીનેશન દૂર કરવાની સાબિત થયેલી પદ્ધતિઓ.',
      },
    ],
    faqs: [
      {
        q: 'આ પુસ્તક કોના માટે સૌથી વધુ ઉપયોગી છે?',
        a: 'વિદ્યાર્થીઓ, નોકરી કે વ્યવસાય કરતા યુવાનો, અને જે વ્યક્તિઓ સતત ચિંતા કે ઓવરથિંકિંગથી પરેશાન છે તેમના માટે આ પુસ્તક અત્યંત લાભદાયી છે.',
      },
      {
        q: 'ખરીદી પછી પીડીએફ તરત મળી જશે?',
        a: 'હા! Razorpay થી ચૂકવણી પૂર્ણ થતાં જ તુરંત માસ્ટર પીડીએફ ડાઉનલોડ લિંક અને બ્રાઉઝર રીડર એક્સેસ સક્રિય થઈ જાય છે.',
      },
      {
        q: 'શું હું પ્રિન્ટ કાઢી શકું?',
        a: 'હા, તમે ડાઉનલોડ કરેલી PDF ને તમારી વ્યક્તિગત અભ્યાસ માટે સરળતાથી પ્રિન્ટ કરી શકો છો.',
      },
    ],
    reviews: [
      {
        name: 'રાહુલ ગોંડલિયા',
        role: 'કોલેજ વિદ્યાર્થી, રાજકોટ',
        comment:
          'પરીક્ષાના તણાવ અને નિષ્ફળતાના ડર વખતે આ પુસ્તકે મને નવી દિશા આપી. મનીષ સરનું માર્ગદર્શન જીવન બદલનારું છે.',
        rating: 5,
      },
      {
        name: 'જયેશભાઈ વઘાસિયા',
        role: 'ઉદ્યોગસાહસિક, વડોદરા',
        comment:
          'ધંધામાં નુકસાન થયા પછી મને લાગતું હતું કે બધું પૂરું થઈ ગયું. આ પુસ્તકે મને ફરીથી ઊભા થવાની માનસિક હિંમત આપી.',
        rating: 5,
      },
    ],
  },
  'combo-bundle': {
    id: 'combo-bundle',
    canonicalSlug: 'combo-bundle',
    aliases: ['combo', 'bundle'],
    title: 'Complete Master E-Book Bundle (2-Book Pack)',
    gujaratiTitle: 'બંને માસ્ટર પુસ્તકો બંડલ (Complete Collection)',
    subtitle: 'Get Both Master E-Books: Jivan Jitvu Che (276 P.) + Man Haryu (150 P.)',
    price: 349,
    totalPages: 426,
    badge: 'BEST VALUE • COMPLETE 2-BOOK PACK',
    coverImage: '/books/images/Man-Haryu-To-Badhu-Haryu_Gujarati_Master.png',
    samplePdf: '/books/pdf/Jivan-Jitvu-Che-To-Parivar-Thi-Sharu-Karo_Sample_Preview.pdf',
    description:
      'પરિવાર સુખ-શાંતિ + માનસિક મજબૂતીનું સંપૂર્ણ સંકલન. બંને માસ્ટર ઈ-બુકના સંપૂર્ણ ૪૨૬ પૃષ્ઠો માત્ર ₹૩૪૯ માં કાયમી એક્સેસ સાથે.',
    longDescription: [
      'આ કોમ્બો બંડલમાં મનીષ વાઘાસિયાના બંને સૌથી લોકપ્રિય ગુજરાતી માસ્ટર પુસ્તકો એક સાથે મળે છે.',
      '૧. "જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો" (૨૭૬ પૃષ્ઠો) - પરિવારમાં પ્રેમ, સંવાદ અને પેરેન્ટિંગ માસ્ટરી.',
      '૨. "મન હાર્યું તો બધું હાર્યું" (૧૫૦ પૃષ્ઠો) - માનસિક મજબૂતી, આત્મવિશ્વાસ અને ઓવરથિંકિંગમાંથી મુક્તિ.',
      'એકસાથે ખરીદી કરવાથી તમને બંને પુસ્તકોની સંપૂર્ણ PDF અને લાઇફટાઇમ વેબ રીડર એક્સેસ મળે છે.',
    ],
    pillars: [
      {
        title: 'સંપૂર્ણ ૪૨૬ પૃષ્ઠોનો સંગ્રહ',
        desc: 'પરિવાર અને માનસિક ઘડતરના તમામ ૧૬ પ્રકરણોનું ઊંડાણપૂર્વકનું માર્ગદર્શન.',
      },
      {
        title: 'ઇન્સ્ટન્ટ બંને PDF ડાઉનલોડ',
        desc: 'ઓફલાઇન વાંચવા માટે બંને પુસ્તકોની ઉચ્ચ ગુણવત્તાવાળી માસ્ટર પીડીએફ.',
      },
      {
        title: 'ફ્લેટ સ્પેશિયલ બંડલ પ્રાઇસ',
        desc: 'બંને પુસ્તકો એકસાથે માત્ર ₹૩૪૯ માં (સંપૂર્ણ પારદર્શક કિંમત).',
      },
      {
        title: 'વોટ્સએપ અને ઈમેલ પર લાઇફટાઇમ સપોર્ટ',
        desc: 'ભવિષ્યમાં ગમે ત્યારે ફરીથી ડાઉનલોડ કરવાની સુવિધા.',
      },
    ],
    chapters: [
      {
        title: 'બુક ૧: જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો (૨૭૬ પૃષ્ઠો)',
        subtitle: 'પરિવારનું સાચું સ્થાન, ડિજિટલ ડિટોક્સ અને ૨૧ દિવસનો પડકાર',
        summary: 'પરિવારમાં શાંતિ અને બાળકના સંસ્કારનું સંપૂર્ણ ગાઇડ.',
      },
      {
        title: 'બુક ૨: મન હાર્યું તો બધું હાર્યું (૧૫૦ પૃષ્ઠો)',
        subtitle: 'આંતરિક શક્તિ, નિષ્ફળતામાંથી પુનઃનિર્માણ અને આત્મવિશ્વાસ',
        summary: 'માનસિક મજબૂતી અને પડકારો સામે જીતવાનું માસ્ટર ગાઇડ.',
      },
    ],
    faqs: [
      {
        q: 'કોમ્બો ખરીદવાથી બંને પુસ્તકો કેવી રીતે મળશે?',
        a: 'પેમેન્ટ પૂર્ણ થતાં જ સ્ક્રીન પર બંને પુસ્તકોના અલગ અલગ ડાઉનલોડ બટન દેખાશે અને તમારા ઈમેલ પર બંને લિંક આવી જશે.',
      },
      {
        q: 'શું હું અલગ અલગ સમયે બંને પુસ્તકો ડાઉનલોડ કરી શકું?',
        a: 'હા! તમારી ડાઉનલોડ લિંક ૩૦ દિવસ સુધી સક્રિય રહેશે અને તમે ગમે ત્યારે ફરીથી ડાઉનલોડ કરી શકો છો.',
      },
    ],
    reviews: [
      {
        name: 'ડૉ. મનોજ જોશી',
        role: 'પ્રોફેસર, સુરત',
        comment:
          'મેં બંને પુસ્તકો કોમ્બોમાં લીધા. મારા સમગ્ર પરિવાર માટે આ એક અનમોલ ભેટ સાબિત થઈ છે.',
        rating: 5,
      },
    ],
  },
}

export function BookProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const { user } = useUser()
  const [showStickyBar, setShowStickyBar] = useState(false)

  // Find book by slug or alias
  const normalizedSlug = (slug || 'jivan-jitvu-che').toLowerCase().trim()
  let book = BOOKS_DATA[normalizedSlug]

  if (!book) {
    // Check aliases
    for (const key of Object.keys(BOOKS_DATA)) {
      if (BOOKS_DATA[key].aliases.includes(normalizedSlug)) {
        book = BOOKS_DATA[key]
        break
      }
    }
  }

  // Handle sticky bar visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowStickyBar(true)
      } else {
        setShowStickyBar(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!book) {
    return <Navigate to="/resources" replace />
  }

  const isOwned = isBookOwned(user?.id, book.id)
  const token = getDownloadToken(book.id)

  const handleDownloadMaster = () => {
    if (token) {
      window.open(`${API_URL}/api/payment/download-book?token=${token}&bookId=${book.id}`, '_blank')
    } else {
      window.open(`${API_URL}/api/payment/download-book?token=restored&bookId=${book.id}`, '_blank')
    }
    notification.success({
      message: 'Download Started',
      description: `Downloading '${book.title}'.`,
    })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: book.gujaratiTitle,
        text: `${book.gujaratiTitle} — મનીષ વાઘાસિયાનું માસ્ટર પુસ્તક`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      notification.success({
        message: 'Link Copied',
        description: 'Page link copied to clipboard.',
      })
    }
  }

  // Rich Schema.org Structured Data
  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: book.gujaratiTitle,
      alternateName: book.title,
      author: {
        '@type': 'Person',
        name: 'Manish Vaghasiya',
        url: 'https://www.manishvaghasiya.com/about',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Manas Life Coach',
      },
      inLanguage: 'gu',
      bookFormat: 'https://schema.org/EBook',
      numberOfPages: book.totalPages,
      description: book.description,
      image: `https://www.manishvaghasiya.com${book.coverImage}`,
      offers: {
        '@type': 'Offer',
        price: book.price.toString(),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `https://www.manishvaghasiya.com/books/${book.canonicalSlug}`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${book.gujaratiTitle} (${book.title})`,
      image: `https://www.manishvaghasiya.com${book.coverImage}`,
      description: book.description,
      brand: {
        '@type': 'Brand',
        name: 'Manish Vaghasiya',
      },
      offers: {
        '@type': 'Offer',
        price: book.price.toString(),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      },
      // aggregateRating removed: Google requires ratings to come from real reviews
      // visible on the page. Add it back only with genuine, verifiable review data.
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: book.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ]

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      <SeoHead
        title={`${book.gujaratiTitle} | Official Gujarati E-Book | Manish Vaghasiya`}
        description={book.description}
        canonicalUrl={`https://www.manishvaghasiya.com/books/${book.canonicalSlug}`}
        ogImage={`https://www.manishvaghasiya.com/og/${book.canonicalSlug}.jpg`}
        jsonLd={jsonLdData}
      />

      {/* Sticky Mobile Buy Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-amber-200 px-4 py-2.5 shadow-2xl md:hidden transition-all duration-300">
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-9 h-12 object-cover rounded shadow border border-amber-200 shrink-0"
              />
              <div className="truncate">
                <p className="text-xs font-bold text-slate-900 truncate leading-tight">
                  {book.gujaratiTitle}
                </p>
                <p className="text-xs font-bold text-amber-700">₹{book.price}</p>
              </div>
            </div>

            <div className="shrink-0">
              {isOwned ? (
                <Button
                  type="primary"
                  size="middle"
                  icon={<DownloadOutlined />}
                  onClick={handleDownloadMaster}
                  className="!bg-emerald-600 !font-bold !rounded-xl"
                >
                  Download PDF
                </Button>
              ) : (
                <RazorpayCheckout
                  amountInRupees={book.price}
                  itemName={book.gujaratiTitle}
                  bookId={book.id}
                  buttonText={`ખરીદો ₹${book.price}`}
                  buttonClassName="!h-10 !rounded-xl !bg-amber-600 !text-white !font-bold !text-sm !px-4 !shadow"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb Header */}
      <div className="editorial-container px-4 pt-6 pb-2">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 whitespace-nowrap">
            <Link to="/" className="hover:text-amber-700">Home</Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-amber-700">E-Books Store</Link>
            <span>/</span>
            <span className="min-w-0 truncate text-slate-800 font-medium">
              {book.gujaratiTitle}
            </span>
          </div>
          <button
            onClick={handleShare}
            className="flex shrink-0 items-center gap-1 text-slate-600 hover:text-amber-700 font-medium"
          >
            <ShareAltOutlined />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Main Hero & Purchase Section */}
      <section className="editorial-container px-4 py-6">
        <div className="rounded-3xl border border-amber-200/80 bg-white p-5 sm:p-8 lg:p-10 shadow-sm">
          <Row gutter={[32, 32]} align="middle">
            {/* Left: Book Cover Mockup & Sample Preview Button */}
            <Col xs={24} md={10} lg={9} className="text-center">
              <div className="relative inline-block mx-auto group">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-200 to-orange-200 rounded-3xl blur-lg opacity-40 group-hover:opacity-70 transition duration-500" />
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="relative w-56 sm:w-64 md:w-full max-w-[280px] mx-auto rounded-2xl shadow-xl border border-amber-100 object-cover transform transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute -top-3 -right-3 z-10 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md ring-2 ring-white">
                  {book.totalPages} Pages
                </span>
              </div>

              {/* Free Sample Preview Link */}
              <div className="mt-5 space-y-2">
                <Link to={`/reader/${book.id}`} className="block">
                  <Button
                    size="large"
                    icon={<EyeOutlined />}
                    block
                    className="!h-auto !min-h-[48px] !whitespace-normal !py-2.5 !px-4 !text-sm sm:!text-base !leading-snug !rounded-2xl !border-amber-300 !text-amber-900 !font-semibold hover:!border-amber-500 hover:!bg-amber-50"
                  >
                    પ્રથમ ૧૫ પૃષ્ઠો મફત વાંચો (Free Preview)
                  </Button>
                </Link>
                <p className="text-[11px] text-slate-400">
                  કોઈ રજીસ્ટ્રેશન વગર બ્રાઉઝરમાં સેમ્પલ વાંચો
                </p>
              </div>
            </Col>

            {/* Right: Persuasive Details & Instant UPI Checkout */}
            <Col xs={24} md={14} lg={15}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag color="gold" className="!rounded-full !font-semibold !px-3">
                    {book.badge}
                  </Tag>
                  <Tag color="cyan" className="!rounded-full !font-semibold !px-3">
                    GUJARATI MASTER EDITION
                  </Tag>
                </div>

                <Title level={2} className="!mb-1 !font-serif text-slate-900 !text-2xl sm:!text-3xl lg:!text-4xl">
                  {book.gujaratiTitle}
                </Title>
                <p className="text-slate-600 text-sm sm:text-base font-medium">
                  {book.subtitle}
                </p>

                {/* Author Credentials */}
                <div className="flex items-center gap-3 pt-1 pb-2">
                  <img
                    src="/manish/opt/about-portrait.webp"
                    alt="Manish Vaghasiya"
                    className="w-10 h-10 rounded-full object-cover border-2 border-amber-400 shadow-sm"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      મનીષ વાઘાસિયા (Manish Vaghasiya)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ગુજરાતી લેખક અને પ્રેરક વક્તા • 20+ Years Mentoring
                    </p>
                  </div>
                </div>

                {/* Flat Pricing Card */}
                <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-amber-50/80 p-4 sm:p-5">
                  <div className="flex items-baseline justify-between mb-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-amber-800">
                        ₹{book.price}
                      </span>
                      <span className="text-xs text-slate-600 font-medium">
                        (ફ્લેટ કિંમત • All Inclusive)
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      ઇન્સ્ટન્ટ ડિલિવરી
                    </span>
                  </div>

                  {/* Checklist of what user receives */}
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700 mt-3 pt-3 border-t border-amber-200/60">
                    <div className="flex items-center gap-2">
                      <CheckCircleFilled className="text-emerald-600" />
                      <span>સંપૂર્ણ {book.totalPages} પૃષ્ઠોની હાઈ-રિઝોલ્યુશન માસ્ટર PDF ડાઉનલોડ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircleFilled className="text-emerald-600" />
                      <span>મોબાઈલ, આઈફોન, ટેબ્લેટ અને લેપટોપમાં આજીવન ઑફલાઇન વાંચન</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircleFilled className="text-emerald-600" />
                      <span>તમારા ઈમેલ પર તુરંત ડાઉનલોડ લિંક અને બ્રાઉઝરમાં ઇન્સ્ટન્ટ PDF સેવ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <SafetyCertificateFilled className="text-blue-600" />
                      <span>૧૦૦% સુરક્ષિત Razorpay પેમેન્ટ (Google Pay, PhonePe, UPI, Cards)</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <div className="mt-5">
                    {isOwned ? (
                      <div className="space-y-2">
                        <div className="rounded-xl bg-emerald-100 border border-emerald-300 p-3 text-center text-xs text-emerald-800 font-semibold">
                          ✓ તમે આ પુસ્તક ખરીદી લીધું છે (You own this e-book)
                        </div>
                        <Button
                          type="primary"
                          size="large"
                          block
                          icon={<DownloadOutlined />}
                          onClick={handleDownloadMaster}
                          className="!h-13 !rounded-2xl !bg-emerald-600 hover:!bg-emerald-700 !font-bold !text-base shadow-md"
                        >
                          Download Complete Master PDF
                        </Button>
                      </div>
                    ) : (
                      <RazorpayCheckout
                        amountInRupees={book.price}
                        itemName={book.gujaratiTitle}
                        bookId={book.id}
                        buttonText={`ખરીદો માત્ર ₹${book.price} માં (Instant UPI Access)`}
                        buttonClassName="!w-full max-w-full !min-h-[54px] !h-auto !rounded-2xl !bg-gradient-to-r !from-amber-600 !via-amber-500 !to-yellow-500 !px-4 sm:!px-8 !py-3.5 !text-sm sm:!text-base !font-bold !text-white hover:!opacity-95 !shadow-xl !border-0 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] whitespace-normal text-center"
                      />
                    )}
                  </div>
                </div>

                {/* Trust Guarantees */}
                <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] text-slate-500">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <ThunderboltFilled className="text-amber-500 text-sm mb-1 block" />
                    <span>Instant Link</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <SafetyCertificateOutlined className="text-emerald-600 text-sm mb-1 block" />
                    <span>Razorpay Secure</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <MailOutlined className="text-blue-500 text-sm mb-1 block" />
                    <span>Email Delivery</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Book Description & Pillars */}
      <section className="editorial-container px-4 py-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              પુસ્તક પરિચય (About This Book)
            </span>
            <Title level={3} className="!font-serif text-slate-900 !mt-1 !mb-4">
              શા માટે આ પુસ્તક દરેક ગુજરાતી પરિવાર માટે અનિવાર્ય છે?
            </Title>
            <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
              {book.longDescription.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <Title level={4} className="!font-serif text-slate-900 !mb-6">
              મુખ્ય ૪ આધારસ્તંભો (4 Core Life Pillars)
            </Title>
            <Row gutter={[20, 20]}>
              {book.pillars.map((pillar, idx) => (
                <Col xs={24} sm={12} key={idx}>
                  <div className="h-full rounded-2xl border border-amber-100 bg-amber-50/40 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-200 text-amber-900 font-bold text-xs">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-slate-900 text-base m-0">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 m-0 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </section>

      {/* Table of Contents & Chapter Breakdown */}
      <section className="editorial-container px-4 py-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            પ્રકરણોની ઝાંખી (Table of Contents)
          </span>
          <Title level={3} className="!font-serif text-slate-900 !mt-1 !mb-6">
            પુસ્તકની અંદર શું છે? (Inside The Chapters)
          </Title>

          <div className="space-y-3">
            {book.chapters.map((ch, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-amber-300 transition bg-slate-50/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base m-0">
                      {ch.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-800 font-medium mt-1 mb-2">
                      {ch.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 m-0">
                      {ch.summary}
                    </p>
                  </div>
                  <Tag color="default" className="shrink-0 text-xs font-semibold">
                    પ્રકરણ {idx + 1}
                  </Tag>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center pt-4 border-t border-slate-100">
            <Link to={`/reader/${book.id}`}>
              <Button
                type="dashed"
                size="large"
                icon={<EyeOutlined />}
                className="!h-auto !min-h-[48px] !max-w-full !whitespace-normal !py-2.5 !px-4 !text-sm sm:!text-base !leading-snug !rounded-2xl !font-semibold !text-amber-800 !border-amber-300 hover:!border-amber-500"
              >
                પ્રથમ ૧૫ પૃષ્ઠો સેમ્પલ રીડરમાં વાંચો (Preview First 15 Pages)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reader Feedback / Reviews */}
      <section className="editorial-container px-4 py-6">
        <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50/60 to-orange-50/40 p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-8">
            <Tag color="gold" className="!rounded-full font-semibold">
              વાચકોના અનુભવો (Reader Testimonials)
            </Tag>
            <Title level={3} className="!font-serif text-slate-900 !mt-2">
              ગુજરાતના વાલીઓ અને યુવાનો શું કહે છે?
            </Title>
          </div>

          <Row gutter={[20, 20]}>
            {book.reviews.map((rev, idx) => (
              <Col xs={24} sm={12} key={idx}>
                <div className="h-full rounded-2xl bg-white border border-amber-100 p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 mb-2">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <StarFilled key={i} className="text-sm" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 font-bold text-xs">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 m-0">{rev.name}</p>
                      <p className="text-[11px] text-slate-500 m-0">{rev.role}</p>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="editorial-container px-4 py-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm">
          <div className="max-w-xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              પ્રશ્નોત્તરી (FAQ)
            </span>
            <Title level={3} className="!font-serif text-slate-900 !mt-1">
              વારંવાર પૂછાતા પ્રશ્નો
            </Title>
          </div>

          <div className="space-y-4">
            {book.faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 p-4 sm:p-5 bg-slate-50/50">
                <h4 className="font-bold text-slate-900 text-sm sm:text-base m-0 mb-2">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 m-0 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Combo Upsell Banner (if single book) */}
      {book.id !== 'combo-bundle' && (
        <section className="editorial-container px-4 py-6">
          <div className="rounded-3xl border-2 border-amber-300 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 p-6 sm:p-8 text-white shadow-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <Tag className="!bg-white !text-amber-800 !border-0 font-bold !rounded-full">
                  SPECIAL OFFER • COMPLETE COLLECTION
                </Tag>
                <h3 className="text-xl sm:text-2xl font-bold font-serif m-0">
                  બંને માસ્ટર પુસ્તકો મેળવો માત્ર ₹૩૪૯ માં
                </h3>
                <p className="text-xs sm:text-sm text-amber-100 max-w-xl m-0">
                  "જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો" (૨૭૬ પૃષ્ઠો) + "મન હાર્યું તો બધું હાર્યું" (૧૫૦ પૃષ્ઠો). સંપૂર્ણ કૌટુંબિક અને માનસિક માર્ગદર્શન.
                </p>
              </div>

              <div className="shrink-0">
                <Link to="/books/combo-bundle">
                  <Button
                    size="large"
                    className="!h-13 !rounded-2xl !bg-white !text-amber-900 !font-bold !text-base hover:!bg-amber-50 shadow-lg !border-0 px-8"
                  >
                    કોમ્બો જુઓ માત્ર ₹૩૪૯
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

