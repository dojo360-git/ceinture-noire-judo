const groups = [
 ['NAGE WAZA','Techniques debout','Koshi-waza','Techniques de hanche',[
 ['haraï-goshi','qTo8HlAAkOo'],['kubi-nage','SU7Id6uVJ44','La playlist ne comporte pas de vidéo intitulée kubi-nage. Cette vidéo présente koshi-guruma, une technique apparentée ; vérifiez la forme demandée avec votre professeur.'],['koshi-guruma','SU7Id6uVJ44'],['o-goshi','yhu1mfy2vJ4'],['tsurikomi-goshi','McfzA0yRVt4'],['uchi-mata','iUpSu5J-bgw'],['uki-goshi','bPKwtB4lyOQ']]],
 ['NAGE WAZA','Techniques debout','Te-waza','Techniques de main',[
 ['ippon-seoi-nage','FQnOlCxo4oI'],['kata-guruma','cnHRhSy8yi4'],['uki-otoshi','6H5tmncOY4Q'],['tai-otoshi','4x6S3Q-Ktv8'],['morote-seoi-nage','zIq0xI0ogxk','La playlist nomme cette démonstration « Seoi-nage ».']]],
 ['NAGE WAZA','Techniques debout','Ashi-waza','Techniques de jambe',[
 ['de-ashi-baraï (haraï)','4BUUvqxi_Kk'],['hiza-guruma','JPJx9-oAVns'],['sasae-tsurikomi-ashi','699i--pvYmE'],['ko-soto-gari','jeQ541ScLB4'],['ko-uchi-gari','3Jb3tZvr9Ng'],['okuri-ashi-baraï (haraï)','nw1ZdRjrdRI'],['o-soto-gari','c-A_nP7mKAc'],['o-uchi-gari','0itJFhV9pDQ'],['uchi-mata','iUpSu5J-bgw']]],
 ['NAGE WAZA','Techniques debout','Sutemi-waza','Techniques de sacrifice',[
 ['sumi-gaeshi','5VhduA5xkbA'],['tomoe-nage','880WbHvHv6A']]],
 ['NE WAZA','Techniques au sol','Osaekomi-waza','Immobilisations',[
 ['hon-gesa-gatame','NDaQuJOFBYk','La playlist nomme cette démonstration « Kesa-gatame ».'],['kami-shiho-gatame','HFuMjOv0WN8'],['yoko-shiho-gatame','TT7XJVSEQxA'],['tate-shiho-gatame','55-rFmBx53g'],['ushiro-gesa-gatame','SBapox2M2dE']]],
 ['NE WAZA','Techniques au sol','Shime-waza','Étranglements',[
 ['gyaku-juji-jime','t3tQriIPdlI'],['kata-juji-jime','3VZVUAmiMD8'],['nami-juji-jime','k2cHry9HByQ'],['hadaka-jime','9f0n8jez7iA'],['okuri-eri-jime','EiqyoVcIAi8']]],
 ['NE WAZA','Techniques au sol','Kansetsu-waza','Clés aux coudes',[
 ['ude-hishigi-juji-gatame','OWgSOlCuMXw'],['ude-hishigi-ude-gatame','SBf0aTma1VI'],['ude-garami','AIlTvZb4RlE']]]
];

const translations = {
 'haraï-goshi':'Hanche balayée','kubi-nage':'Projection par le cou','koshi-guruma':'Roue autour de la hanche','o-goshi':'Grande projection de hanche','tsurikomi-goshi':'Hanche en pêchant','uchi-mata':'Fauchage par l’intérieur de la cuisse','uki-goshi':'Hanche flottée',
 'ippon-seoi-nage':'Projection par-dessus une épaule','kata-guruma':'Roue autour des épaules','uki-otoshi':'Renversement flottant','tai-otoshi':'Renversement du corps','morote-seoi-nage':'Projection par-dessus l’épaule à deux mains',
 'de-ashi-baraï (haraï)':'Balayage du pied avancé','hiza-guruma':'Roue autour du genou','sasae-tsurikomi-ashi':'Blocage du pied en pêchant','ko-soto-gari':'Petit fauchage extérieur','ko-uchi-gari':'Petit fauchage intérieur','okuri-ashi-baraï (haraï)':'Balayage des deux pieds','o-soto-gari':'Grand fauchage extérieur','o-uchi-gari':'Grand fauchage intérieur','sumi-gaeshi':'Renversement dans l’angle','tomoe-nage':'Projection en cercle',
 'hon-gesa-gatame':'Contrôle fondamental en écharpe','kami-shiho-gatame':'Contrôle des quatre coins par le dessus','yoko-shiho-gatame':'Contrôle latéral des quatre coins','tate-shiho-gatame':'Contrôle longitudinal des quatre coins','ushiro-gesa-gatame':'Contrôle arrière en écharpe',
 'gyaku-juji-jime':'Étranglement croisé inversé','kata-juji-jime':'Étranglement croisé mixte','nami-juji-jime':'Étranglement croisé normal','hadaka-jime':'Étranglement à mains nues','okuri-eri-jime':'Étranglement par les deux revers',
 'ude-hishigi-juji-gatame':'Clé de bras en croix','ude-hishigi-ude-gatame':'Clé de bras par contrôle du bras','ude-garami':'Clé de bras enroulé'
};
const catalogue=document.querySelector('#catalogue'), search=document.querySelector('#search'), result=document.querySelector('#result'), empty=document.querySelector('#empty');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function render(){
 const q=normalize(search.value.trim());let count=0,last='';catalogue.replaceChildren();let tableBody;
 for(const [domain,translation,family,meaning,items] of groups){
  const shown=items.filter(([name])=>normalize([name,translations[name]||'',family,meaning,domain,translation].join(' ')).includes(q));if(!shown.length)continue;
  if(domain!==last){const h=document.createElement('div');h.className='domain';h.innerHTML=`<p>${domain}</p><h3>${translation}</h3>`;catalogue.append(h);last=domain;
   {const wrap=document.createElement('div');wrap.className='kata-table-wrap';const table=document.createElement('table');table.className='kata-table uv2-table';table.innerHTML='<thead><tr><th scope="col">Famille</th><th scope="col">Technique JP</th><th scope="col">Technique FR</th><th scope="col">YouTube</th></tr></thead>';tableBody=document.createElement('tbody');table.append(tableBody);wrap.append(table);catalogue.append(wrap)}
  }
  {
   for(const [index,[name,id,note]] of shown.entries()){count++;const row=document.createElement('tr');const familyCell=document.createElement('th');familyCell.scope='rowgroup';familyCell.rowSpan=shown.length;familyCell.append(document.createTextNode(family),document.createElement('br'));const familyTranslation=document.createElement('span');familyTranslation.className='family-translation';familyTranslation.textContent=meaning;familyCell.append(familyTranslation);const jp=document.createElement('td');jp.textContent=name;const fr=document.createElement('td');fr.textContent=translations[name];const video=document.createElement('td');const link=document.createElement('a');link.href=`https://www.youtube.com/watch?v=${id}&list=PLtz539PTepc16H2iu5F3Q3D7_He1EYlIQ`;link.target='_blank';link.rel='noopener';link.textContent='🥋 YouTube';video.append(link);if(note){const p=document.createElement('p');p.className='video-note';p.textContent=note;video.append(p)}if(index===0)row.append(familyCell);row.append(jp,fr,video);tableBody.append(row)}

  }
 }
 result.textContent=`${count} technique${count>1?'s':''}`;empty.hidden=count!==0
}
search.addEventListener('input',render);render();
