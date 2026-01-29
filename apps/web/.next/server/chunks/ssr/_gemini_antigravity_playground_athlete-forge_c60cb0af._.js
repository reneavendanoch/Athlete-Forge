module.exports=[635574,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"registerServerReference",{enumerable:!0,get:function(){return d.registerServerReference}});let d=a.r(723843)},95809,(a,b,c)=>{"use strict";function d(a){for(let b=0;b<a.length;b++){let c=a[b];if("function"!=typeof c)throw Object.defineProperty(Error(`A "use server" file can only export async functions, found ${typeof c}.
Read more: https://nextjs.org/docs/messages/invalid-use-server-value`),"__NEXT_ERROR_CODE",{value:"E352",enumerable:!1,configurable:!0})}}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ensureServerEntryExports",{enumerable:!0,get:function(){return d}})},499812,a=>{"use strict";var b=a.i(635574),c=a.i(95809);let d=[{id:1,title:"Contract Offer Received",description:"Nike has sent a new endorsement proposal.",time:"2 hours ago",read:!1,type:"offer",date:new Date(Date.now()-72e5).toISOString(),details:`
            <div class="space-y-4">
                <p><strong>Nike</strong> has extended an offer for the <strong>"Future of Sport"</strong> campaign.</p>
                <div class="bg-muted p-4 rounded-lg space-y-2">
                    <div class="flex justify-between">
                        <span class="text-muted-foreground">Base Compensation:</span>
                        <span class="font-bold">$15,000</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-muted-foreground">Deliverables:</span>
                        <span class="font-medium">3 Posts, 2 Stories</span>
                    </div>
                     <div class="flex justify-between">
                        <span class="text-muted-foreground">Duration:</span>
                        <span class="font-medium">3 Months</span>
                    </div>
                </div>
                <p class="text-sm text-muted-foreground">This contract includes exclusivity for athletic wear during the campaign period.</p>
            </div>
        `},{id:2,title:"New Message",description:"Coach Mike sent you a training update.",time:"5 hours ago",read:!1,type:"message",date:new Date(Date.now()-18e6).toISOString(),details:`
            <div class="space-y-2">
                <p><strong>From: Coach Mike</strong></p>
                <p>Hey Sarah,</p>
                <p>Great work on the vertical leap drills yesterday. I've adjusted your plyometric schedule for next week to focus more on explosive power recovery.</p>
                <ul class="list-disc list-inside text-sm text-muted-foreground pl-2">
                    <li>Monday: Rest / Light Stretch</li>
                    <li>Tuesday: High Intensity Plyos</li>
                    <li>Wednesday: Strength & Conditioning</li>
                </ul>
                <p>See you at practice!</p>
            </div>
        `},{id:3,title:"Profile Verified",description:"Your athlete profile has been verified.",time:"1 day ago",read:!0,type:"system",date:new Date(Date.now()-864e5).toISOString(),details:`
            <div class="text-center py-4">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 class="text-lg font-bold">You're Verified!</h3>
                <p class="text-muted-foreground mt-2">Your profile now displays the blue checkmark, increasing trust with scouts and sponsors.</p>
            </div>
        `},{id:4,title:"Subscription Renewed",description:"Your Pro subscription has been successfully renewed.",time:"3 days ago",read:!0,type:"system",date:new Date(Date.now()-2592e5).toISOString(),details:"<p>Receipt #123456. Thank you for staying with AthleteForge Pro!</p>"},{id:5,title:"Suspicious Login Attempt",description:"We blocked a login attempt from a new device.",time:"1 week ago",read:!0,type:"alert",date:new Date(Date.now()-6048e5).toISOString(),details:"<p>We detected a login attempt from <strong>London, UK</strong>. Since this is unusual for you, we blocked it. If this was you, please verify your device in Settings.</p>"}];async function e(a=20,b=0){return await new Promise(a=>setTimeout(a,500)),d.slice(b,b+a)}async function f(a){return d=d.map(b=>b.id===a?{...b,read:!0}:b),{success:!0}}async function g(){return d=d.map(a=>({...a,read:!0})),{success:!0}}(0,c.ensureServerEntryExports)([e,f,g]),(0,b.registerServerReference)(e,"6064a6299612f8991ca222dc0f366a5b8ae544654b",null),(0,b.registerServerReference)(f,"404a9ec80fac00a8ef647edc29549245790aba2927",null),(0,b.registerServerReference)(g,"005191eb7d137e90e16802c71586faca82248ccd52",null),a.s([],630268),a.i(630268),a.s(["005191eb7d137e90e16802c71586faca82248ccd52",()=>g,"404a9ec80fac00a8ef647edc29549245790aba2927",()=>f,"6064a6299612f8991ca222dc0f366a5b8ae544654b",()=>e],499812)}];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_c60cb0af._.js.map