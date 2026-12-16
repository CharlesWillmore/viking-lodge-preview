const historySlides = [
  "Viking Lodge No. 394",
  "Churchie’s Masonic Lodge Viking is the masonic lodge of Churchie  School. Churchie has a reputation as being a  well ‘rounded’ school which fosters the talents  of any pupil. Viking is the natural vehicle for past students  as well as inquisitive men that have not been  to the school, to develop themselves in a  supportive environment.",
  "Reverend William Morris — “The Boss” Churchie was founded in 1912 by the Reverend  William Morris, a robust figure that believed in  training “characters as well as minds”,  encouraging students to participate in sport in  addition to their studies.",
  "The Churchie Patron Saint  St Magnus of Orkney When the Churchie was formed, Morris drew  inspiration from his hero, Saint Magnus — a  Viking warrior turned Christian.",
  "Magnus was Murdered  in 1117 for his beliefs... Morris admired Magnus for his strength of  character as he mantained his Christian belief  in the face of adversity. The manner of his  death is told in the Orkneyinga Saga…",
  "The Orkneyinga Saga  Magnus is slain When Magnus the friend of God was led out to  slaughter, he spoke to Hakkon’s cook Lifolf:  “Stand thou before me, and hew me on my  head a great wound, for it beseems not to  chop off chiefs’ heads like thieves’; strengthen  thyself, wretched man, for I have prayed for  thee to God that he may have mercy on thee.”  After that he signed himself with the cross, and  bowed himself to the stroke. And his spirit  passed to heaven. The spot where it happened  was mossy and stony. But in a short time, the  worthiness of earl Magnus before God was so  bright that there sprung up a green meadow.",
  "Churchie’s Badge Morris designed a school badge with battle  axes to stand for fierce Viking courage – but  crossed to show self-sacrifice.  These were surmounted by a Viking helmet,  not with the traditional horns but with the  Wings of an Eagle. The school’s motto ALIS  AQUILAE translates as “On the wings of an  Eagle”.",
  "Churchie Traditions In setting the school up, Morris ran with his  Viking theme — the first school “house”  became Magnus, the school magazine became  “The Viking”.  The swimming test demanded from every new  pupil, and taking precedence over all other  activities, was called the “Viking”.",
  "The Origins of Viking Lodge After the Second Word War, ex-servicemen  sought out organisations in [had] the same  comaraderie and values that they had  experienced during [service]. Freemasonry was just such an organisation &  there was such a boom in member numbers,  that many new Lodges were formed.",
  "Viking Lodge is Consecrated There were five wise old men who were the  instigators and driving force behind the  Lodge’s inauguration: Byrne Hart; L.A. Little;  J.L. Mactaggart; W.C. Poulsen and G. Ward. Each of these men had links with the School,  was a Foundation Past Master and, whilst not  one had been a pupil at the School, they each  embraced the principles and philosophy  engendered there. Viking Lodge was consecrated on 30th August  1947. It was the first School Lodge formed  under the jurisdiction of The United Grand  Lodge of Queensland.",
  "Viking Values are based on Churchie’s Values ACADEMIC EXCELLENCE PERSONAL GROWTH SERVICE SPIRITUAL AWARENESS",
  "Viking today… Viking Lodge has flourished over the last 75  years. This has [happened] because of the  leadership of an [unfair] share of extraordinary  talented men. Whilst the Lodge maintains its traditions and  values, we also keep pace with the [shifting  world] that we live in. Demographics in  [Queensland / Australia] have changed and  Viking’s membership has reflected that. Our  members include many from overseas and men  of different faiths.",
  "Interested to find out more? If you would like to find out more about Viking,  please get in touch with our Secretary. He will  contact you to have a brief conversation and  from there we usually organise a meeting over  coffee or a beer. Contact  Viking Lodge Secretary →"
];

const presentation = document.querySelector('#presentation');
const slideImage = presentation.querySelector('img');
const contactLink = presentation.querySelector('a');
let currentSlide = 0;

const dots = historySlides.map((_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Slide ' + (index + 1));
  dot.addEventListener('click', () => showSlide(index));
  presentation.querySelector('.dots').append(dot);
  return dot;
});

function showSlide(index) {
  const total = historySlides.length;
  currentSlide = (index + total) % total;
  const number = currentSlide + 1;
  slideImage.alt = historySlides[currentSlide];
  presentation.querySelector('source').srcset = 'assets/history/portrait-' + number + '.webp';
  slideImage.src = 'assets/history/wide-' + number + '.webp';
  presentation.querySelector('.count').textContent = number + ' of ' + total;
  dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === currentSlide)));
  contactLink.hidden = number !== total;
}

document.querySelector('#history').addEventListener('click', () => {
  showSlide(0);
  presentation.showModal();
});
presentation.querySelector('.dismiss').onclick = () => presentation.close();
contactLink.onclick = () => presentation.close();
presentation.querySelector('.prev').onclick = () => showSlide(currentSlide - 1);
presentation.querySelector('.next').onclick = () => showSlide(currentSlide + 1);
presentation.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentSlide + (event.key === 'ArrowRight' ? 1 : -1));
    if (dots.includes(event.target)) dots[currentSlide].focus();
  }
});
let start;
presentation.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
});
presentation.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) {
    showSlide(currentSlide + (dx < 0 ? 1 : -1));
  }
  start = null;
});
