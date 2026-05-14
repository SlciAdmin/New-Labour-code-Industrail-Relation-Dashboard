// ============================================================
// INDUSTRIAL RELATIONS CODE, 2020 — COMPLETE SECTION DATA
// 104 Sections across 14 Chapters
// ============================================================
const CODE_SECTIONS = [
{sec:"1",ch:"I",title:"Short title, extent and commencement",provision:"Code extends to whole India; different dates for different provisions may be appointed by Central Government notification. Came into force on 21st November 2025 vide S.O. 5320(E).",app:"All Industrial Establishments"},
{sec:"2",ch:"I",title:"Definitions",provision:"Comprehensive definitions: appropriate Government, arbitrator, award, employer, employee, fixed-term employment, industrial dispute, industrial establishment, lay-off, lockout, retrenchment, strike, Trade Union, wages, worker, etc.",app:"All"},
{sec:"3",ch:"II",title:"Works Committee",provision:"Industrial establishments with 100 or more workers employed in preceding 12 months shall constitute Works Committee. Equal representation of employers and workers. Functions: promote amity and good relations, comment on matters of common interest.",app:"100+ Workers"},
{sec:"4",ch:"II",title:"Grievance Redressal Committee",provision:"Industrial establishments with 20 or more workers shall constitute Grievance Redressal Committee. Max 10 members. Equal employer-worker representation. Adequate women representation. Application within 1 year of cause; decision within 30 days. Appeal to Conciliation Officer within 60 days.",app:"20+ Workers"},
{sec:"5",ch:"III",title:"Registrar of Trade Unions",provision:"State Government may by notification appoint Registrar of Trade Unions and Additional/Joint/Deputy Registrars who shall exercise such powers as State Government may specify.",app:"Trade Unions"},
{sec:"6",ch:"III",title:"Criteria for registration",provision:"Any 7 or more members of a Trade Union may apply for registration. Trade Union of workers shall be registered only if at least 10% of workers or 100 workers (whichever less) engaged in establishment are members on date of application.",app:"Trade Unions"},
{sec:"7",ch:"III",title:"Provisions to be contained in constitution or rules of Trade Union",provision:"Rules must specify: name, objects, purposes for which general funds applicable, membership register, admission of ordinary members, subscription, conditions of benefits, annual general body meeting, election of office-bearers every 3 years, safe custody of funds, annual audit, rules amendment, dissolution.",app:"Trade Unions"},
{sec:"8",ch:"III",title:"Application for registration, alteration of name and procedure thereof",provision:"Application made electronically or otherwise accompanied by: declaration by affidavit, copy of rules with resolution, resolution authorizing applicants, federation resolution. General statement of assets/liabilities if existing more than 1 year.",app:"Trade Unions"},
{sec:"9",ch:"III",title:"Registration of Trade Union and cancellation thereof",provision:"Registrar registers by entering particulars in register and issues certificate of registration. Cancellation grounds: application by union, contravention of Code, members fall below 10% or 100 workers (whichever less). 60-day prior notice for cancellation.",app:"Trade Unions"},
{sec:"10",ch:"III",title:"Appeal against non-registration or cancellation of registration",provision:"Person aggrieved by refusal/cancellation may appeal to Tribunal within prescribed period. Tribunal after hearing may dismiss appeal or direct Registrar to register/set aside cancellation.",app:"Trade Unions"},
{sec:"11",ch:"III",title:"Communication to Trade Union and change in its registration particulars",provision:"All communications/notices to be sent to registered head office address. Trade Union to inform Registrar if members fall below threshold; also to inform of any change in particulars, constitution or rules.",app:"Trade Unions"},
{sec:"12",ch:"III",title:"Incorporation of a registered Trade Union",provision:"Every registered Trade Union is a body corporate with perpetual succession and common seal; may acquire and hold movable/immovable property, contract, sue and be sued.",app:"Trade Unions"},
{sec:"13",ch:"III",title:"Certain Acts not to apply to registered Trade Unions",provision:"Societies Registration Act 1860, Co-operative Societies Act 1912, Multi-State Co-operative Societies Act 2002, Companies Act 2013 and corresponding State laws shall NOT apply to registered Trade Unions.",app:"Trade Unions"},
{sec:"14",ch:"III",title:"Recognition of negotiating union or negotiating council",provision:"Sole negotiating union if 51%+ workers on muster roll. If no Union has 51%+, negotiating council formed with unions having 20%+ workers (one rep per 20%). Valid 3 years (extendable to max 5 years).",app:"Industrial Establishments"},
{sec:"15",ch:"III",title:"Objects of general fund, composition of separate fund and membership fee of Trade Union",provision:"General funds spent only on prescribed objects. Trade Union may constitute separate fund for civic/political interests from separate contributions. No member compelled to contribute. Subscriptions as prescribed.",app:"Trade Unions"},
{sec:"16",ch:"III",title:"Immunity from civil suit in certain cases",provision:"No suit against registered Trade Union/office-bearer/member for acts done in contemplation/furtherance of industrial dispute on ground that it induces breach of employment contract or interferes with trade.",app:"Trade Unions"},
{sec:"17",ch:"III",title:"Criminal conspiracy in furtherance of objects of Trade Union",provision:"No office-bearer/member liable under Section 120-B(2) IPC for agreement between members furthering Trade Union objects (Sec 15), unless agreement is to commit an offence.",app:"Trade Unions"},
{sec:"18",ch:"III",title:"Enforceability of agreements",provision:"Agreement between members of registered Trade Union not void/voidable merely because objects are in restraint of trade.",app:"Trade Unions"},
{sec:"19",ch:"III",title:"Right to inspect books of Trade Union",provision:"Account books and members list of registered Trade Union open to inspection by office-bearers and members at times provided in rules.",app:"Trade Unions"},
{sec:"20",ch:"III",title:"Rights of minor to membership of Trade Union",provision:"Person who has attained age of 14 years and is employed in non-hazardous industry may be member of registered Trade Union subject to its rules.",app:"Trade Unions"},
{sec:"21",ch:"III",title:"Disqualification of office-bearers of Trade Unions",provision:"Disqualified if: (i) under 18; (ii) convicted by court for offence involving moral turpitude (5-year bar after release); (iii) Tribunal has directed disqualification. Minister/office of profit holders also disqualified.",app:"Trade Unions"},
{sec:"22",ch:"III",title:"Adjudication of disputes of Trade Unions",provision:"Disputes between Trade Unions, between members and union (registration/management/election), refusal of admission, federation disputes — application to Tribunal having jurisdiction. Civil court jurisdiction barred.",app:"Trade Unions"},
{sec:"23",ch:"III",title:"Proportion of office-bearers to be connected with industry",provision:"Unorganised sector: not less than half of total office-bearers must be actually engaged in establishment/industry. Other sectors: all except not more than 1/3 of office-bearers or 5 (whichever less) must be employees.",app:"Trade Unions"},
{sec:"24",ch:"III",title:"Change of name, amalgamation, notice of change and its effect",provision:"Trade Union may change name (2/3 majority); may amalgamate as prescribed. Notice in writing signed by secretary and 7 members to be sent to Registrar. Registrar registers change if compliant.",app:"Trade Unions"},
{sec:"25",ch:"III",title:"Dissolution",provision:"Notice of dissolution signed by 7 members and secretary sent to Registrar within 14 days. Registrar registers if compliant with rules. If rules silent on fund distribution, Registrar divides funds among members.",app:"Trade Unions"},
{sec:"26",ch:"III",title:"Annual returns",provision:"Annual general statement forwarded to Registrar on/before prescribed date with audited particulars of receipts/expenditure/assets/liabilities of year ending 31 December. Statement of changes in office-bearers + rules copy. Alterations sent within 15 days.",app:"Trade Unions"},
{sec:"27",ch:"III",title:"Recognition of Trade Unions at Central and State level",provision:"Central Government may recognise Trade Union/federation as Central Trade Union; State Government may recognise as State Trade Union. Disputes decided by prescribed authority.",app:"Trade Unions"},
{sec:"28",ch:"IV",title:"Application of this Chapter",provision:"Applies to every industrial establishment with 300 or more workers employed (or were employed) on any day of preceding 12 months. Does not apply to workers under Government service rules.",app:"300+ Workers"},
{sec:"29",ch:"IV",title:"Making of model standing orders by Central Government and temporary application",provision:"Central Government to make Model Standing Orders. Until employer's Standing Orders are certified, Model Standing Orders deemed adopted in that establishment.",app:"300+ Workers"},
{sec:"30",ch:"IV",title:"Preparation of draft standing orders by employer and procedure for certification",provision:"Employer to prepare draft within 6 months of Chapter applicability, based on Model Standing Orders covering First Schedule matters. Consult Trade Unions/negotiating union/council. Forward to certifying officer electronically. Adoption of Model SO = deemed certified. Certification within 60 days of receipt.",app:"300+ Workers"},
{sec:"31",ch:"IV",title:"Certifying officer and appellate authority to have powers of civil court",provision:"Certifying officer and appellate authority have civil court powers: receiving evidence, administering oath, enforcing attendance, compelling production of documents. Clerical/arithmetical errors correctable.",app:"300+ Workers"},
{sec:"32",ch:"IV",title:"Appeals",provision:"Employer/Trade Union/negotiating union/council/representative body may appeal certifying officer's order to Appellate Authority within 60 days of receipt. Appellate Authority disposes in prescribed manner.",app:"300+ Workers"},
{sec:"33",ch:"IV",title:"Date of operation of standing orders and its availability",provision:"Standing Orders come into operation on expiry of 30 days from authenticated copies being sent (or 7 days from appellate authority order). Text maintained in prescribed language and manner for workers' information.",app:"300+ Workers"},
{sec:"34",ch:"IV",title:"Register of standing orders",provision:"Certifying officer files copy of all certified Standing Orders in register/electronic form. Furnishes copy on payment of prescribed fee.",app:"300+ Workers"},
{sec:"35",ch:"IV",title:"Duration and modification of standing orders",provision:"Standing Orders not modifiable for 6 months from date of operation, except by agreement between employer-workers/Trade Union. Application for modification to certifying officer with copies of proposed modifications.",app:"300+ Workers"},
{sec:"36",ch:"IV",title:"Oral evidence in contradiction of standing orders not admissible",provision:"No oral evidence having effect of adding to or varying/contradicting certified Standing Orders shall be admitted in any Court.",app:"300+ Workers"},
{sec:"37",ch:"IV",title:"Interpretation, etc., of standing orders",provision:"Questions on application/interpretation of certified Standing Orders may be referred to Tribunal having territorial jurisdiction. Tribunal's decision after hearing parties is final and binding.",app:"300+ Workers"},
{sec:"38",ch:"IV",title:"Time-limit for completing disciplinary proceedings and liability to pay subsistence allowance",provision:"Worker suspended pending inquiry: investigation/inquiry ordinarily within 90 days. Subsistence allowance: 50% wages for first 90 days; 75% for remaining period if delay not attributable to worker.",app:"300+ Workers"},
{sec:"39",ch:"IV",title:"Power to exempt",provision:"Appropriate Government may by notification exempt conditionally/unconditionally any industrial establishment or class from all or any provisions of this Chapter.",app:"300+ Workers"},
{sec:"40",ch:"V",title:"Notice of change",provision:"No employer to effect change in service conditions on Third Schedule matters without 21 days' notice in prescribed manner to affected workers.",app:"All Establishments"},
{sec:"41",ch:"V",title:"Power of appropriate Government to exempt",provision:"Appropriate Government may by notification direct Section 40 shall not apply (or apply subject to conditions) to a class of industrial establishments or workers.",app:"All"},
{sec:"42",ch:"VI",title:"Voluntary reference of disputes to arbitration",provision:"Employer and workers may by written agreement refer existing/apprehended industrial dispute to arbitration before reference to Tribunal. Arbitration agreement in prescribed form.",app:"All"},
{sec:"43",ch:"VII",title:"Conciliation officers",provision:"Appropriate Government by notification appoints conciliation officers charged with mediating and promoting settlement of industrial disputes.",app:"All"},
{sec:"44",ch:"VII",title:"Industrial Tribunal",provision:"Appropriate Government constitutes Industrial Tribunals. Two members: Judicial Member + Administrative Member. Judicial Member presides.",app:"All"},
{sec:"45",ch:"VII",title:"Finality of constitution of Tribunal",provision:"No notification appointing Judicial/Administrative Member can be called in question. No act/proceeding shall be invalid by reason of vacancy or defect in constitution.",app:"All"},
{sec:"46",ch:"VII",title:"National Industrial Tribunal",provision:"Central Government may constitute National Industrial Tribunal for disputes involving national importance or affecting establishments in more than one State.",app:"All"},
{sec:"47",ch:"VII",title:"Decision of Tribunal or National Industrial Tribunal",provision:"Decision by consensus of members. If members differ, point referred to appropriate Government which appoints Judicial Member of other Tribunal/NIT to decide.",app:"All"},
{sec:"48",ch:"VII",title:"Disqualifications for members of Tribunal and National Industrial Tribunal",provision:"Person not appointed/continued if not independent (connected to dispute or industry) or has attained 65 years of age.",app:"All"},
{sec:"49",ch:"VII",title:"Procedure and powers of arbitrator, conciliation officer, Tribunal and National Industrial Tribunal",provision:"Civil court powers: enforcing attendance, examining on oath, compelling production of documents, issuing commissions.",app:"All"},
{sec:"50",ch:"VII",title:"Powers of Tribunal and National Industrial Tribunal to give appropriate relief in case of discharge or dismissal of worker",provision:"Tribunal/NIT may set aside discharge/dismissal/termination order if not justified, direct reinstatement with conditions, or award lesser punishment.",app:"All"},
{sec:"51",ch:"VII",title:"Transfer of pending cases",provision:"Pending cases before Labour Court/Tribunal under repealed Industrial Disputes Act 1947 transferred to Tribunal under this Code.",app:"All"},
{sec:"52",ch:"VII",title:"Adjustment of services of presiding officers under repealed Act",provision:"Presiding officer of Labour Court/Tribunal/National Tribunal under repealed Industrial Disputes Act 1947, holding office at commencement and qualified, shall be Judicial Member of Tribunal/NIT for remaining period.",app:"All"},
{sec:"53",ch:"VII",title:"Conciliation and adjudication of dispute",provision:"Conciliation officer holds proceedings (not after 2 years from dispute). Investigate, induce settlement. Settlement report or failure report to Government within 45 days (or 14 days if Sec 62 notice received).",app:"All"},
{sec:"54",ch:"VII",title:"Reference to and functions of National Industrial Tribunal",provision:"Central Government may refer industrial dispute to NIT involving national importance or affecting establishments in more than one State.",app:"All"},
{sec:"55",ch:"VII",title:"Form of award, its communication and commencement",provision:"Award in writing signed by Judicial/Administrative Member. Communicated to parties. Enforceable after 30 days of communication unless declaration on public grounds.",app:"All"},
{sec:"56",ch:"VII",title:"Payment of full wages to worker pending proceedings in higher Courts",provision:"Where Tribunal/NIT directs reinstatement and employer challenges in HC/SC, employer pays full wages last drawn during pendency.",app:"All"},
{sec:"57",ch:"VII",title:"Persons on whom settlements and awards are binding",provision:"Settlement outside conciliation binds parties to agreement. Conciliation settlement/arbitration award/Tribunal/NIT award binds all parties, summoned parties, heirs/successors/assigns of employer, all workers present or future.",app:"All"},
{sec:"58",ch:"VII",title:"Period of operation of settlements and awards",provision:"Settlement: operative from agreed date or signing date. Award: 1 year (Government may shorten or extend up to total 3 years). Termination by 60-day notice.",app:"All"},
{sec:"59",ch:"VII",title:"Recovery of money due from employer",provision:"Worker may apply for recovery of money due under settlement/award/Chapters IX-X within 1 year. Government issues certificate; Collector recovers as arrear of land revenue.",app:"All"},
{sec:"60",ch:"VII",title:"Commencement and conclusion of proceedings",provision:"Conciliation: commences on date of first meeting after notice/reference receipt. Arbitrator/Tribunal/NIT: commences on filing/reference date.",app:"All"},
{sec:"61",ch:"VII",title:"Certain matters to be kept confidential",provision:"Information obtained about Trade Union/individual business which is not otherwise available shall not be included in report/award if written request for confidentiality made.",app:"All"},
{sec:"62",ch:"VIII",title:"Prohibition of strikes and lock-outs",provision:"No strike without: 60-day notice; or within 14 days of giving notice; or before specified date; during conciliation proceedings or 7 days after; during Tribunal/NIT proceedings or 60 days after.",app:"All Industrial Establishments"},
{sec:"63",ch:"VIII",title:"Illegal strikes and lock-outs",provision:"Strike/lockout illegal if: commenced/declared in contravention of Section 62; continued in contravention of order under Sec 42(7).",app:"All"},
{sec:"64",ch:"VIII",title:"Prohibition of financial aid to illegal strikes or lock-outs",provision:"No person to knowingly spend or apply any money in direct furtherance or support of any illegal strike or lockout.",app:"All"},
{sec:"65",ch:"IX",title:"Application of sections 67 to 69",provision:"Sections 67-69 do NOT apply to: (a) industrial establishments under Chapter X; (b) establishments with less than 50 workers on average preceding month; (c) seasonal/intermittent establishments.",app:"50+ Workers"},
{sec:"66",ch:"IX",title:"Definition of continuous service",provision:"Continuous service = uninterrupted service including sickness/authorised leave/accident/legal strike/lockout. Deemed continuous: 1 year if worked 190 days (mines) or 240 days (others) in 12 months.",app:"All"},
{sec:"67",ch:"IX",title:"Rights of workers laid-off for compensation, etc.",provision:"Laid-off worker (other than badli/casual) with 1+ year continuous service: 50% of basic wages + DA for laid-off days (except weekly holidays).",app:"Lay-off"},
{sec:"68",ch:"IX",title:"Duty of an employer to maintain muster rolls of workers",provision:"Even during lay-off, employer must maintain muster roll and provide for entries by workers presenting themselves at establishment at appointed time during normal working hours.",app:"Lay-off"},
{sec:"69",ch:"IX",title:"Workers not entitled for compensation in certain cases",provision:"No lay-off compensation if worker: (i) refuses alternative employment in same/nearby establishment (within 8 km); (ii) does not present himself once a day; (iii) lay-off due to strike/slowdown.",app:"Lay-off"},
{sec:"70",ch:"IX",title:"Conditions precedent to retrenchment of workers",provision:"Worker with 1+ year continuous service retrenched only if: (a) 1 month notice in writing with reasons, or wages in lieu; (b) compensation = 15 days' average pay × completed years (above 6 months).",app:"Retrenchment"},
{sec:"71",ch:"IX",title:"Procedure for retrenchment",provision:"Citizen worker of particular category to be retrenched: employer shall ordinarily retrench last employed worker (last-come-first-go), unless reasons recorded for deviation.",app:"Retrenchment"},
{sec:"72",ch:"IX",title:"Re-employment of retrenched worker",provision:"If employer proposes to take any person into employment within 1 year of retrenchment, prescribed opportunity to be given to retrenched workers (citizens of India).",app:"Retrenchment"},
{sec:"73",ch:"IX",title:"Compensation to workers in case of transfer of establishment",provision:"On transfer of ownership/management, worker with 1+ year continuous service entitled to notice and compensation as if retrenched (Sec 70).",app:"Transfer"},
{sec:"74",ch:"IX",title:"Sixty days' notice to be given of intention to close down any undertaking",provision:"Employer intending closure: 60-day notice in prescribed manner to appropriate Government stating reasons. Exceptions: <50 workers in preceding 12 months; construction undertakings.",app:"Closure"},
{sec:"75",ch:"IX",title:"Compensation to workers in case of closing down of undertakings",provision:"Closure: every worker with 1+ year continuous service entitled to notice and compensation as if retrenched (Sec 70). Closure due to unavoidable circumstances: max 3 months' average pay.",app:"Closure"},
{sec:"76",ch:"IX",title:"Effect of laws inconsistent with this Chapter",provision:"Chapter IX overrides other laws/standing orders/awards/contracts. Worker entitled to more favourable benefits under other instruments continues to receive those.",app:"All"},
{sec:"77",ch:"X",title:"Application of this Chapter",provision:"Applies to industrial establishments (not seasonal/intermittent) with 300+ workers (or higher number notified by appropriate Government) employed on average per working day in preceding 12 months.",app:"300+ Workers"},
{sec:"78",ch:"X",title:"Prohibition of lay-off",provision:"No lay-off (other than badli/casual) without PRIOR PERMISSION of appropriate Government on application. Exception: shortage of power, natural calamity, mine fire/flood/gas/explosion (apply within 30 days). 60-day Government decision.",app:"300+ Workers"},
{sec:"79",ch:"X",title:"Conditions precedent to retrenchment of workers to which Chapter X applies",provision:"Worker with 1+ year continuous service retrenched only after: (a) 3 months' notice in writing with reasons or wages in lieu; (b) PRIOR PERMISSION of appropriate Government. 60-day decision.",app:"300+ Workers"},
{sec:"80",ch:"X",title:"Procedure for closing down an industrial establishment",provision:"Employer intending closure: PRIOR PERMISSION application 90 days before intended closure date with reasons, copy to workers' representatives. 60-day Government decision.",app:"300+ Workers"},
{sec:"81",ch:"X",title:"Duty of an employer to maintain muster rolls of workers",provision:"Even during lay-off, employer must maintain muster roll and provide for worker entries when presenting themselves at establishment at appointed time during normal working hours.",app:"300+ Workers"},
{sec:"82",ch:"X",title:"Certain provisions of Chapter IX to apply to industrial establishment to which this Chapter applies",provision:"Provisions of Sections 66, 71, 72, 73, and 76 of Chapter IX also apply to establishments under Chapter X.",app:"300+ Workers"},
{sec:"83",ch:"XI",title:"Worker re-skilling fund",provision:"Appropriate Government to set up Worker Re-skilling Fund. Fund consists of: (a) employer's contribution equal to 15 days' wages last drawn for every retrenched worker. 15 days' wages credited to retrenched worker's account within 45 days.",app:"All Employers"},
{sec:"84",ch:"XII",title:"Prohibition of unfair labour practice",provision:"No employer, worker, or Trade Union (whether registered or not) shall commit any unfair labour practice specified in the Second Schedule.",app:"All"},
{sec:"85",ch:"XIII",title:"Power of officers of appropriate Government to impose penalty in certain cases",provision:"Appropriate Government may appoint officer to hold inquiry and impose penalty. Failure to pay penalty within 90 days: fine ₹50,000–₹2 lakh.",app:"All"},
{sec:"86",ch:"XIII",title:"Penalties",provision:"Sec 78/79/80 contravention: ₹1L–₹10L fine; repeat ₹5L–₹20L + imprisonment 6 months. Sec 67/70/73/75: ₹50K–₹2L fine. Unfair labour practice: ₹10K–₹2L. Trade Union default: ₹1K–₹10K.",app:"All"},
{sec:"87",ch:"XIII",title:"Cognizance of offences",provision:"No court takes cognizance except on complaint made by or under authority of appropriate Government. No court inferior to Metropolitan Magistrate / Judicial Magistrate First Class tries offences.",app:"All"},
{sec:"88",ch:"XIII",title:"Offences by companies",provision:"If offence committed by company, every person in-charge and responsible for conduct of business at the time, as well as the company, deemed guilty.",app:"All"},
{sec:"89",ch:"XIII",title:"Composition of offences",provision:"Offences not punishable with imprisonment only may be compounded by Gazetted Officer for 50% of max fine (fine-only offences) or 75% (imprisonment up to 1 year). Amount credited to Social Security Fund.",app:"All"},
{sec:"90",ch:"XIV",title:"Conditions of service, etc., to remain unchanged under certain circumstances during pendency of proceedings",provision:"During pendency of industrial dispute, employer cannot alter service conditions to worker's prejudice or discharge/punish for connected misconduct without authority's permission.",app:"All"},
{sec:"91",ch:"XIV",title:"Special provision for adjudication as to whether conditions of service, etc., changed during pendency of proceedings",provision:"Where employer contravenes Sec 90 during pendency, aggrieved employee may file complaint in prescribed manner.",app:"All"},
{sec:"92",ch:"XIV",title:"Power to transfer certain proceedings",provision:"Appropriate Government may transfer pending proceedings from one Tribunal to another.",app:"All"},
{sec:"93",ch:"XIV",title:"Protection of persons",provision:"No person refusing to take part in illegal strike/lockout liable to expulsion from Trade Union/society, fine, penalty, deprivation of right or disability/disadvantage.",app:"All"},
{sec:"94",ch:"XIV",title:"Representation of parties",provision:"Worker may be represented by: Trade Union office-bearer (if member), federation office-bearer, or co-worker authorised in prescribed manner. No legal practitioner in conciliation.",app:"All"},
{sec:"95",ch:"XIV",title:"Removal of doubts in interpretation of award or settlement",provision:"If appropriate Government opines difficulty/doubt arises in interpretation of award/settlement, may refer to Tribunal/NIT.",app:"All"},
{sec:"96",ch:"XIV",title:"Power to exempt",provision:"Appropriate Government may exempt (conditionally/unconditionally) establishment from any provision where adequate provisions exist.",app:"All"},
{sec:"97",ch:"XIV",title:"Jurisdiction of civil courts barred",provision:"No civil court has jurisdiction in respect of any matter to which any provision of this Code applies.",app:"All"},
{sec:"98",ch:"XIV",title:"Protection of action taken in good faith",provision:"No suit, prosecution or other legal proceeding lies against any person for anything done in good faith in pursuance of this Code or rules made thereunder.",app:"All"},
{sec:"99",ch:"XIV",title:"Power of appropriate Government to make rules",provision:"Appropriate Government may, subject to previous publication, make rules for giving effect to Code. Rules laid before Parliament/State Legislature.",app:"All"},
{sec:"100",ch:"XIV",title:"Delegation of powers",provision:"Appropriate Government may by notification direct that any power exercisable by it under Code or rules be exercisable also by subordinate officer/authority.",app:"All"},
{sec:"101",ch:"XIV",title:"Power to amend Schedules",provision:"Central Government may by notification add to/alter/amend First, Second, and Third Schedules. Notifications laid before Parliament for 30 days.",app:"All"},
{sec:"102",ch:"XIV",title:"Amendment of Act 7 of 2017",provision:"Finance Act 2017, Eighth Schedule, Serial No. 1: substitutes 'Industrial Tribunal constituted by the Central Government under Section 44(1) of the Industrial Relations Code, 2020'.",app:"All"},
{sec:"103",ch:"XIV",title:"Power to remove difficulties",provision:"Central Government may by order published in Official Gazette make provisions to remove implementation difficulties within 3 years of Code commencement.",app:"All"},
{sec:"104",ch:"XIV",title:"Repeal and savings",provision:"Repeals 3 earlier labour laws: (a) Trade Unions Act 1926; (b) Industrial Employment (Standing Orders) Act 1946; (c) Industrial Disputes Act 1947. Actions taken under repealed Acts deemed taken under this Code.",app:"All"}
];

// ============================================================
// INDUSTRIAL RELATIONS (CENTRAL) RULES, 2026 — 50 RULES
// ============================================================
const RULES = [
{r:"1",ch:"I",t:"Short title and commencement — Industrial Relations (Central) Rules, 2026 effective from publication in Official Gazette",c:"Preliminary",thresh:"All",codeRef:"Sec 1, Sec 99", date:"08 May 2026"},
{r:"2",ch:"I",t:"Definitions — Code, electronically, Form, section and other key terms",c:"Preliminary",thresh:"All",codeRef:"Sec 2", date:"08 May 2026"},
{r:"3",ch:"I",t:"References of certain authorities and officers of industrial establishments — Administrator for UTs without legislature; Officer-in-charge for railways/government undertakings",c:"Preliminary",thresh:"All",codeRef:"Sec 2", date:"08 May 2026"},
{r:"4",ch:"I",t:"Memorandum of settlement — FORM-I; signed by employer and workers/Trade Union representatives; copy to conciliation officer/Deputy CLC(C)",c:"Conciliation",thresh:"All",codeRef:"Sec 2, Sec 53", date:"08 May 2026"},
{r:"5",ch:"II",t:"Works Committee and its constitution — composition (max 20 members), nomination by employer, election by workers, term 3 years, women representation, meetings every 3 months",c:"Works Committee",thresh:"100+ Workers",codeRef:"Sec 3", date:"08 May 2026"},
{r:"6",ch:"II",t:"Grievance Redressal Committee — max 10 members, equal representation, women representation, term 3 years; chosen by negotiating union/council or workers",c:"Grievance",thresh:"20+ Workers",codeRef:"Sec 4", date:"08 May 2026"},
{r:"7",ch:"II",t:"Application to Grievance Committee — employee may file application with name, designation, code, department, service length, grievance details, relief sought; within 1 year of cause",c:"Grievance",thresh:"20+ Workers",codeRef:"Sec 4", date:"08 May 2026"},
{r:"8",ch:"II",t:"Application to conciliation officer — within 60 days of Grievance Committee decision or expiry of 30 days; online on MoLE portal through Trade Union",c:"Conciliation",thresh:"All",codeRef:"Sec 4", date:"08 May 2026"},
{r:"9",ch:"III",t:"Manner of recognition of negotiating union or negotiating council — sole union if 51%+ membership; verification by Central Government appointed verification officer; secret ballot procedure; symbols allotted; valid 3-5 years",c:"Trade Union",thresh:"All",codeRef:"Sec 14", date:"08 May 2026"},
{r:"10",ch:"IV",t:"Model Standing Orders — adoption by employer; intimation to Certifying Officer electronically/by speed post; deemed certified if no observation in 30 days",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 29, Sec 30", date:"08 May 2026"},
{r:"11",ch:"IV",t:"Choosing of representatives of workers where there is no Trade Union — Certifying Officer calls meeting; 15 days for comments on draft standing orders",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 30", date:"08 May 2026"},
{r:"12",ch:"IV",t:"Authentication of certified standing order — certified by Certifying Officer; sent electronically + hard copy by speed post within 7 days to employer and Trade Unions",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 30", date:"08 May 2026"},
{r:"13",ch:"IV",t:"Statement to accompany draft standing orders — name, address, email, contact, employee details, Trade Union particulars; tabular statement for modifications",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 30", date:"08 May 2026"},
{r:"14",ch:"IV",t:"Conditions for submission of draft standing orders in similar establishments — group of employers may submit joint draft to Additional CLC(C); certification with hearing opportunity",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 30", date:"08 May 2026"},
{r:"15",ch:"IV",t:"Disposal of appeal — appeal against Certifying Officer's order within 60 days; appeal in tabular form with reasons; appellate authority decision",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 32", date:"08 May 2026"},
{r:"16",ch:"IV",t:"Serving of order and text of standing orders — order served within 3 days; text in Hindi/English/local language; displayed at entrance and on portal",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 33", date:"08 May 2026"},
{r:"17",ch:"IV",t:"Register of standing orders — FORM-III; Certifying Officer maintains electronically; unique number, name, nature, date of certification, areas of operation; copy at ₹2/page",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 34", date:"08 May 2026"},
{r:"18",ch:"IV",t:"Application for modification of standing orders — electronic/in-person/speed post; particulars of standing orders proposed for modification with tabular statement",c:"Standing Orders",thresh:"300+ Workers",codeRef:"Sec 35", date:"08 May 2026"},
{r:"19",ch:"V",t:"Notice for change — FORM-IV; 21 days notice for change in Third Schedule matters; electronic/speed post/in-person; displayed at notice board and portal",c:"Notice of Change",thresh:"All",codeRef:"Sec 40", date:"08 May 2026"},
{r:"20",ch:"VI",t:"Form of arbitration agreement and manner of signing by parties — FORM-V; signed by employer and workers/Trade Union; arbitrator's written/electronic consent required",c:"Arbitration",thresh:"All",codeRef:"Sec 42", date:"08 May 2026"},
{r:"21",ch:"VI",t:"Issuing of notification — Central Government publishes arbitration notification in Official Gazette and MoLE website; for parties not signatory to agreement",c:"Arbitration",thresh:"All",codeRef:"Sec 42", date:"08 May 2026"},
{r:"22",ch:"VI",t:"Choosing of representatives of workers where there is no Trade Union — workers' representative chosen by majority resolution in FORM-VI",c:"Arbitration",thresh:"All",codeRef:"Sec 42", date:"08 May 2026"},
{r:"23",ch:"VII",t:"Conciliation proceedings — designated portal entry; strike/lockout notice handling; investigation; settlement report on portal within 7 days; affidavit evidence; party submissions",c:"Conciliation",thresh:"All",codeRef:"Sec 43, Sec 53", date:"08 May 2026"},
{r:"24",ch:"VII",t:"Application for recovery of dues — FORM-VII (worker); FORM-VIII (authorized/assignee/heir); FORM-IX (Tribunal for benefit valuation); FORM-X (deceased's heir for Tribunal)",c:"Recovery",thresh:"All",codeRef:"Sec 59", date:"08 May 2026"},
{r:"25",ch:"VIII",t:"Notice of strike — FORM-XI; signed by Trade Union Secretary or 5 elected representatives; 60-day notice; copies to conciliation officer/CLC(C)/MoLE Secretary",c:"Strikes",thresh:"All",codeRef:"Sec 62", date:"08 May 2026"},
{r:"26",ch:"VIII",t:"Notice of lock-out and authority — FORM-XII; speed post/electronic to Trade Union Secretary; conspicuous display; copies to authorities",c:"Strikes",thresh:"All",codeRef:"Sec 62", date:"08 May 2026"},
{r:"27",ch:"IX",t:"Service of notice before retrenchment — FORM-XIII; 30-day notice to Central Government and Deputy CLC(C) via email/speed post; before/after wages paid in lieu",c:"Lay-off/Closure",thresh:"All",codeRef:"Sec 70", date:"08 May 2026"},
{r:"28",ch:"IX",t:"Re-employment to retrenched workers — seniority list 7 days before retrenchment; preference for citizens in vacancies; 15-day notice for vacancies via speed post/email",c:"Lay-off/Closure",thresh:"All",codeRef:"Sec 72", date:"08 May 2026"},
{r:"29",ch:"IX",t:"Service of notice for intended closure — FORM-XIII; 60 days notice before intended closure; copy to Trade Unions/workers representatives",c:"Lay-off/Closure",thresh:"All",codeRef:"Sec 74", date:"08 May 2026"},
{r:"30",ch:"X",t:"Application for intended lay-off and copy to workers — FORM-XIV to Central Government 15 days before; workers served simultaneously; conspicuous display",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 78", date:"08 May 2026"},
{r:"31",ch:"X",t:"Application to continue lay-off — in mines due to fire/flood/gas/explosion; FORM-XIV to Central Government within 30 days specifying days, workers, reasons",c:"Lay-off/Closure",thresh:"Mines",codeRef:"Sec 78", date:"08 May 2026"},
{r:"32",ch:"X",t:"Review of order (Lay-off) — Government may review suo-motu or on application within 30 days; disposal within 2 months with hearing opportunity",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 78", date:"08 May 2026"},
{r:"33",ch:"X",t:"Application for intended retrenchment — FORM-XIV electronically with reasons; copy to workers electronic/in-person/speed post; conspicuous display 60 days before",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 79", date:"08 May 2026"},
{r:"34",ch:"X",t:"Review of order (Retrenchment) — application within 30 days; disposal within 2 months with hearing; suo-motu review within 1 month",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 79", date:"08 May 2026"},
{r:"35",ch:"X",t:"Application for intended closing of industrial establishment — FORM-XIV; 90 days before intended closure; copy to representatives electronic/in-person/speed post",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 80", date:"08 May 2026"},
{r:"36",ch:"X",t:"Review of order (Closure) — application within 30 days; disposal within 2 months; hearing opportunity",c:"Lay-off/Closure",thresh:"300+ Workers",codeRef:"Sec 80", date:"08 May 2026"},
{r:"37",ch:"XI",t:"Worker re-skilling fund — 15 days last drawn wages transferred electronically to CLC(C)/DCLC(C)/RLC(C)/ALC(C) accounts within 10 days of retrenchment; disbursed to worker accounts within 45 days",c:"Lay-off/Closure",thresh:"All Employers",codeRef:"Sec 83", date:"08 May 2026"},
{r:"38",ch:"XII",t:"Manner of composition of offence — FORM-XV notice (4 parts); 15 days to deposit compounding amount; electronic mode; certificate issued",c:"Compounding",thresh:"All",codeRef:"Sec 89", date:"08 May 2026"},
{r:"39",ch:"XIII",t:"Protected workers — every registered Trade Union to inform employer names by 30 April yearly; recognised for 12 months; max number specified under Sec 90(4)",c:"Trade Union",thresh:"All",codeRef:"Sec 90", date:"08 May 2026"},
{r:"40",ch:"XIII",t:"Complaint by aggrieved employee — FORM-XVI electronically or speed post; copies for each opposite party; verified by aggrieved employee/authorized representative",c:"Grievance",thresh:"All",codeRef:"Sec 91", date:"08 May 2026"},
{r:"41",ch:"XIII",t:"Authorisation of worker for representing in proceeding — FORM-VI; non-union worker may authorize any Trade Union officer or co-worker",c:"Misc",thresh:"All",codeRef:"Sec 94", date:"08 May 2026"},
{r:"42",ch:"XIII",t:"Authorisation of employer for representing in proceeding — FORM-VI; non-association employer may authorize any association officer",c:"Misc",thresh:"All",codeRef:"Sec 94", date:"08 May 2026"},
{r:"43",ch:"XIII",t:"Parties bound by acts of representative — party appearing through representative bound by acts of representative",c:"Misc",thresh:"All",codeRef:"Sec 94", date:"08 May 2026"},
{r:"44",ch:"XIII",t:"Enquiry — Under Secretary level enquiry officer; notice issued; video conferencing permitted; max 3 adjournments; Civil Procedure Code applies",c:"Misc",thresh:"All",codeRef:"Sec 85", date:"08 May 2026"},
{r:"45",ch:"XIII",t:"Expenses of witness — same as Civil Court rates of the State where enquiry/adjudication/arbitration conducted",c:"Misc",thresh:"All",codeRef:"Sec 49, Sec 85", date:"08 May 2026"},
{r:"46",ch:"XIII",t:"Publication for communication — specification of email/website/portal in letterheads of all authorities, tribunals, employers, Trade Unions",c:"Misc",thresh:"All",codeRef:"Sec 99", date:"08 May 2026"},
{r:"47",ch:"XIII",t:"Maintenance of records, registers, forms, notice and display board — electronic maintenance; produced on demand to authority",c:"Misc",thresh:"All",codeRef:"Sec 99", date:"08 May 2026"},
{r:"48",ch:"XIII",t:"Appointment of Commissioner — Tribunal may appoint: industry-experienced person, retired civil court judge, stipendiary magistrate, or Tribunal Registrar",c:"Misc",thresh:"All",codeRef:"Sec 59", date:"08 May 2026"},
{r:"49",ch:"XIII",t:"Fee for Commissioner etc. — estimated by Tribunal after consultation; deposited by parties; instalments; variation possible",c:"Misc",thresh:"All",codeRef:"Sec 59", date:"08 May 2026"},
{r:"50",ch:"XIII",t:"Time for submission of report — appointment order indicates date with sufficient time; extension on Commissioner application before expiry",c:"Misc",thresh:"All",codeRef:"Sec 59", date:"08 May 2026"}
];

// ============================================================
// ALL 16 FORMS — With Google Drive Links
// ✅ driveLink added to every form — opens PDF on click
// ============================================================
const FORMS_DATA = [
{
n:"I", ruleRef:"Rule 4", cat:"Settlement", codeRef:"Sec 2(zi), Sec 53",
cc:"#2E6FED", bg:"rgba(46,111,237,0.12)",
driveLink:"https://drive.google.com/file/d/18qdFWtnztGDC4FP9pc22jwY248ouU_B8/view?usp=sharing",
title:"Memorandum of Settlement (during/after conciliation)",
desc:"Settlement record arrived at during conciliation proceedings or between employer and worker(s) directly. Captures names of parties (employer and workers' representatives), short recital of the case, terms of settlement, signatures of parties, witnesses, and conciliation officer's signature. If settlement is reached outside conciliation, the memorandum copy is marked to the concerned Deputy Chief Labour Commissioner (Central).",
fields:["Names of parties representing employer(s)","Names of parties representing worker(s)","Short recital of the case","Terms of settlement","Signatures of parties","Witnesses (1, 2)","Signature of Conciliation Officer (if applicable)"],
who:"Employer + Workers/Trade Union",
deadline:"On settlement of dispute",
filedBy:"Parties → Conciliation Officer/DCLC(C)"
},
{
n:"II", ruleRef:"Rule 9 / Rule 23", cat:"Tribunal", codeRef:"Sec 22, Sec 53",
cc:"#9B72E8", bg:"rgba(155,114,232,0.12)",
driveLink:"https://drive.google.com/file/d/1OgLMMwl0WrSE7pcyv2x9r-mG6oMewmQa/view?usp=sharing",
title:"Application to Industrial Tribunal",
desc:"Application filed before Central Government Industrial Tribunal in jurisdiction where dispute arises. Filed by: workers/Trade Union officers raising Trade Union disputes (Sec 22) or by parties after conciliation failure (Sec 53(6)). Contains applicant and opposite party details, brief facts of dispute, specific issues, and prayer for adjudication.",
fields:["Name and address of applicant(s)","Name and address of opposite party(ies)","Brief facts of the dispute","Specific issues in dispute","Section reference (Sec 22 or Sec 53)","Prayer for adjudication","Signature of worker(s)/Trade Union officer"],
who:"Workers/Trade Union/Party in dispute",
deadline:"Within 90 days of conciliation report or 1 year of Trade Union dispute",
filedBy:"Aggrieved Party → Industrial Tribunal"
},
{
n:"III", ruleRef:"Rule 17", cat:"Standing Orders", codeRef:"Sec 34",
cc:"#E8A020", bg:"rgba(232,160,32,0.12)",
driveLink:"https://drive.google.com/file/d/1m1rXvYBdafzDGpXA8CBf62-Kntbx1gGd/view?usp=sharing",
title:"Register of Certified Standing Orders",
desc:"Electronic register maintained by Certifying Officer of all finally certified, deemed certified, or adopted Model Standing Orders. Contains industrial establishment details, unique number assigned to each standing order, nature of establishment, areas of operation, date of certification, appeal details if any, and amendments.",
fields:["Unique and continuous number","Name of the industrial establishment","Nature of the industrial establishment","Areas of operation","Type of standing order (Model/Deemed/Certified)","Date of certification/adoption","Appeal date and decision","Amendments on appeal","Date of dispatch of standing orders"],
who:"Certifying Officer (electronic register)",
deadline:"Maintained continuously",
filedBy:"Certifying Officer"
},
{
n:"IV", ruleRef:"Rule 19", cat:"Notice", codeRef:"Sec 40",
cc:"#F07832", bg:"rgba(240,120,50,0.12)",
driveLink:"https://drive.google.com/file/d/1AT7BNBrZ8g_klVuAtbEddSW1_KWBRtSN/view?usp=sharing",
title:"Notice of Change of Service Conditions",
desc:"Notice given by employer under Section 40 of the Industrial Relations Code, 2020 to all concerned. Provides 21 days advance notice of intention to effect changes in conditions of service applicable to workers in respect of matters specified in the Third Schedule. Must be displayed conspicuously on notice board, electronic notice board, and uploaded to portal.",
fields:["Name of employer","Address","Date and day","Specific changes intended","Effective date of change","Designation of signing officer","Annexure with detailed changes","Copy distribution list"],
who:"Employer → Workers/Trade Union",
deadline:"21 days before intended change",
filedBy:"Employer"
},
{
n:"V", ruleRef:"Rule 20", cat:"Arbitration", codeRef:"Sec 42",
cc:"#1ECDE8", bg:"rgba(30,205,232,0.10)",
driveLink:"https://drive.google.com/file/d/1UlsDpzMVsF3PWm9D1Dls06uVslD3nN_b/view?usp=sharing",
title:"Agreement for Voluntary Arbitration",
desc:"Tripartite arbitration agreement between parties representing employer(s) and worker(s) for voluntary reference of industrial dispute to arbitration. Identifies specific matters in dispute, details of parties, workers affected, and total number of workers in undertaking.",
fields:["Names of parties representing employer(s)","Names of parties representing worker(s)","Specific matters in dispute","Details of parties to the dispute","Establishment name and address","Worker(s) name or Union name","Total workers in undertaking","Number affected by dispute","Arbitration period (default 60 days)","Signatures with witnesses","Arbitrator(s) consent"],
who:"Employer + Workers/Trade Union",
deadline:"Before referring dispute to Tribunal",
filedBy:"Parties → Conciliation Officer / MoLE Secretary"
},
{
n:"VI", ruleRef:"Rules 22, 41 and 42", cat:"Arbitration", codeRef:"Sec 42, Sec 94",
cc:"#1ECDE8", bg:"rgba(30,205,232,0.10)",
driveLink:"https://drive.google.com/file/d/1Y5nnmnxj4B41RPMPba46rS_4zKcxscyp/view?usp=sharing",
title:"Authorisation for Representation in Proceedings",
desc:"Authorization given by a worker, group of workers, employer, or group of employers to be represented in a proceeding before any authority. Used when worker is not a member of a Trade Union (to authorize a Union officer or co-worker), or when employer is not a member of an employer association.",
fields:["Name of authority/case","Names of worker(s)","Names of employer(s)","Name of authorized representative","Date, month, year of authorization","Address of nominating person(s)","Acceptance signature of representative(s)","Address of representative(s)"],
who:"Worker/Group/Employer → Representative",
deadline:"Before proceedings commence",
filedBy:"Aggrieved Party"
},
{
n:"VII", ruleRef:"Rule 24", cat:"Recovery", codeRef:"Sec 59",
cc:"#F87171", bg:"rgba(248,113,113,0.10)",
driveLink:"https://drive.google.com/file/d/1IB8-m3BfnggXVo5qUvsf8hvWR5XVmUYg/view?usp=sharing",
title:"Application for Recovery of Money Due (by Worker/Group)",
desc:"Application by worker or group of workers under Section 59(1) of the IR Code for recovery of money due from employer under settlement, award, or provisions of Chapter IX/X. Filed with Secretary, MoLE and concerned Deputy CLC(C). Requires demand notice served on employer 15 days prior to filing.",
fields:["Application to Secretary MoLE and Deputy CLC(C)","Employer's name (M/s)","Amount in Rs. (numbers and words)","Basis of claim (Settlement/Award/Chapter IX-X)","Date of award/settlement","Date of demand notice served","Details of amount in Annexure","Signature of applicant(s)","Address","Station and date"],
who:"Worker/Group of Workers",
deadline:"After 15 days of demand notice non-payment",
filedBy:"Worker → MoLE Secretary + Deputy CLC(C)"
},
{
n:"VIII", ruleRef:"Rule 24", cat:"Recovery", codeRef:"Sec 59",
cc:"#F87171", bg:"rgba(248,113,113,0.10)",
driveLink:"https://drive.google.com/file/d/1amX_y_fxSOMX3doSLwADul13RI1HeXrq/view?usp=sharing",
title:"Application for Recovery (by Authorized Person/Assignee/Heir)",
desc:"Application under Section 59(1) by person authorized in writing by worker, or by assignee or heir of a deceased worker, for recovery of money due. Identical structure to FORM-VII but additionally states authorization or heir status.",
fields:["Application to Secretary MoLE and Deputy CLC(C)","Authorized person/assignee/heir's name","Original worker's name","Employer's name (M/s)","Amount in Rs. (numbers and words)","Basis of claim","Date of demand notice","Authorization letter or proof of heirship","Details in Annexure","Signature","Address","Station and date"],
who:"Authorized Person/Assignee/Heir",
deadline:"After 15 days of demand notice non-payment",
filedBy:"Authorized Person → MoLE + Deputy CLC(C)"
},
{
n:"IX", ruleRef:"Rule 24", cat:"Recovery", codeRef:"Sec 59",
cc:"#F87171", bg:"rgba(248,113,113,0.10)",
driveLink:"https://drive.google.com/file/d/1AuhrYz3i0IAOQemumnmoNgiXFSMyj4Ew/view?usp=sharing",
title:"Application to Tribunal for Computation of Money Value of Benefit",
desc:"Application under Section 59(2) by worker to Central Government Industrial Tribunal for determining the money value of a non-monetary benefit due from employer. Tribunal to decide within 3 months.",
fields:["Application to Central Government Industrial Tribunal","Name of applicant(s)","Name of employer (M/s)","Establishment details","Money/benefits claimed in Annexure","Case for admissibility","Place and date","Signature/thumb impression","Address","Annexure with benefit details"],
who:"Worker / Group of Workers",
deadline:"When non-monetary benefit needs valuation",
filedBy:"Worker → Industrial Tribunal"
},
{
n:"X", ruleRef:"Rule 24", cat:"Recovery", codeRef:"Sec 59",
cc:"#F87171", bg:"rgba(248,113,113,0.10)",
driveLink:"https://drive.google.com/file/d/1gLCAnTqZTFvJ0QJvL9Cw9_Mvt3L3y4pF/view?usp=sharing",
title:"Application to Tribunal by Assignee/Heir of Deceased Worker",
desc:"Application under Section 59(2) by assignee or heir of deceased worker to Tribunal for determining money value of benefit due to deceased. Establishes the applicant's status as legal assignee/heir.",
fields:["Application to Industrial Tribunal","Name of applicant (assignee/heir)","Status as assignee/heir","Name of deceased worker","Employer's name (M/s)","Money/benefits claimed","Address of worker and applicant","Place and date","Signature of assignee/heir","Annexure with benefit details and basis"],
who:"Assignee/Heir of Deceased Worker",
deadline:"After worker's death",
filedBy:"Assignee/Heir → Industrial Tribunal"
},
{
n:"XI", ruleRef:"Rule 25", cat:"Strike/Lockout", codeRef:"Sec 62",
cc:"#E858A8", bg:"rgba(232,88,168,0.12)",
driveLink:"https://drive.google.com/file/d/1aoJZzLBRjpqy2le26t0zJA9DEd3yM1vY/view?usp=sharing",
title:"Notice of Strike (by Trade Union/Group of Workers)",
desc:"Statutory 60-day strike notice under Section 62(1) given by registered Trade Union (signed by Secretary) or by 5 elected representatives of workers (where no Trade Union) to the employer. Copies sent to concerned Conciliation Officer, Chief Labour Commissioner (Central), and Secretary MoLE.",
fields:["Name of Union/5 elected representatives","Date of notice","Name of employer","Strike date proposal","Reasons in Annexure (statement of case)","Signature of Union Secretary or 5 representatives","Date of resolution at workers' meeting","Copies to: Conciliation Officer / CLC(C) / Secretary MoLE"],
who:"Trade Union / Workers' Representatives",
deadline:"Minimum 60 days before strike",
filedBy:"Trade Union/Workers → Employer + Authorities"
},
{
n:"XII", ruleRef:"Rule 26", cat:"Strike/Lockout", codeRef:"Sec 62",
cc:"#E858A8", bg:"rgba(232,88,168,0.12)",
driveLink:"https://drive.google.com/file/d/1nRaYHTEDTfCOBwqyuMg6FW6APJbskH3n/view?usp=sharing",
title:"Notice of Lock-out (by Employer)",
desc:"Statutory 60-day lock-out notice under Section 62(2) given by employer to the Secretary of every registered Trade Union of the establishment by speed post or electronically. Must be conspicuously displayed at main entrance notice board or electronic board.",
fields:["Name of employer","Address","Date and day","Department(s)/Section(s) for lock-out","Effective date","Statement of reasons in Annexure","Signature and designation","Copies to: Registered Union(s), Conciliation Officer, CLC(C), Secretary MoLE"],
who:"Employer → Trade Union(s)",
deadline:"Minimum 60 days before lockout",
filedBy:"Employer"
},
{
n:"XIII", ruleRef:"Rules 27 and 29", cat:"Retrenchment", codeRef:"Sec 70, Sec 74",
cc:"#F07070", bg:"rgba(240,112,112,0.12)",
driveLink:"https://drive.google.com/file/d/1F_zlN4jueLpwX2-wLm__5Yd5ApqBvxPL/view?usp=sharing",
title:"Notice of Retrenchment/Closure to Central Government (Chapter IX)",
desc:"Statutory notice to Central Government under Chapter IX for: (a) Retrenchment under Section 70(c) (30 days notice), or (b) Closure under Section 74(1) (60 days notice). To be submitted online to Secretary MoLE with copy to Deputy CLC(C).",
fields:["Industrial establishment/undertaking name","Labour Identification Number (LIN)","Date","Type: Retrenchment OR Closure","Total workers and affected workers","Reason for retrenchment/closure","Notice given to workers (or wages in lieu)","Declaration on payment of dues + compensation","Insolvency proceedings status if any","Compliance with Sec 71-72","Pending court cases declaration","Truth declaration","Employer's name, seal, signature","Authorization letter copy","Copy to: Deputy CLC(C), Registered Unions"],
who:"Employer → Central Government",
deadline:"Retrenchment: 30 days · Closure: 60 days before",
filedBy:"Employer → MoLE Secretary + Deputy CLC(C)"
},
{
n:"XIV", ruleRef:"Rules 30, 31, 33 and 35", cat:"Retrenchment", codeRef:"Sec 78, Sec 79, Sec 80",
cc:"#F07070", bg:"rgba(240,112,112,0.12)",
driveLink:"https://drive.google.com/file/d/152Efs_VwYwIVeNMBpEbQ2rsOPXiIsyUx/view?usp=sharing",
title:"Application for Lay-off/Retrenchment/Closure Permission (Chapter X)",
desc:"Application to Central Government for prior permission under Chapter X (industrial establishments with 300+ workers) for: (a) Lay-off — 15 days before, (b) Retrenchment — 60 days before, or (c) Closure — 90 days before. Comprehensive Annexure-I and Annexure-II required.",
fields:["Establishment/undertaking/employer name","Labour Identification Number","Type: Lay-off/Continuation/Retrenchment/Closure","Workers count (current and proposed)","Effective date","Reasons (Annexure-I)","Notice given OR pay in lieu","Annexure-I: Full establishment details (postal, email, ownership, license, CIN, GSTIN, audit reports, production data)","Annexure-II: Affected workers (UAN, name, category, service date, wages, remarks)","Compliance with Sec 71-72","Insolvency declaration","Court case status","Truth declaration","Permission prayer"],
who:"Employer (300+ workers) → Central Government",
deadline:"Lay-off: 15 days · Retrenchment: 60 days · Closure: 90 days",
filedBy:"Employer → MoLE Secretary"
},
{
n:"XV", ruleRef:"Rule 38", cat:"Compounding", codeRef:"Sec 89",
cc:"#9B72E8", bg:"rgba(155,114,232,0.10)",
driveLink:"https://drive.google.com/file/d/1zR-U2WF5TCb3SSCBm4nbYZyFQcs6hPxk/view?usp=sharing",
title:"Compounding Notice — Offences under IR Code (Parts I, II, III)",
desc:"Three-part form for compounding of first-time offences. PART-I: Notice by Compounding Officer. PART-II: 15-day window for accused to deposit compounding amount electronically. PART-III: Application by accused with proof of deposit.",
fields:["PART-I: Name and address of offender","Establishment address","Particulars of offence","Section under which offence committed","Compounding amount payable","PART-II: 15-day deposit deadline","Bank deposit details","PART-III: Application by accused","Details of compounding amount deposited (electronic receipt)","Prior offence details","Compounding Officer signature","Date and place"],
who:"Compounding Officer → Accused",
deadline:"15 days for accused to deposit",
filedBy:"Compounding Officer (Notice); Accused (Application)"
},
{
n:"XVI", ruleRef:"Rule 40", cat:"Complaint", codeRef:"Sec 91",
cc:"#60A5FA", bg:"rgba(96,165,250,0.10)",
driveLink:"https://drive.google.com/file/d/1YBnBmW-RTJayA7EKtdJERIDRLgJs6-N-/view?usp=sharing",
title:"Complaint by Aggrieved Employee (under Section 91)",
desc:"Complaint by aggrieved employee against employer for contravention of Section 90 of the IR Code. Filed before Conciliation Officer, Arbitrator, Tribunal or National Industrial Tribunal. Electronic/speed post. Multiple copies for each opposite party.",
fields:["Authority: Conciliation Officer/Arbitrator/Tribunal/National Industrial Tribunal","Reference number","Name of complainant(s)","Name of opposite party(ies)","Address","Particulars of alleged contravention","Manner of contravention","Grounds challenging management's order/act","Prayer for relief","Number of copies as required","Date","Signature of complainant","Verification clause"],
who:"Aggrieved Employee",
deadline:"Within 1 year of cause of action",
filedBy:"Aggrieved Employee → Authority"
}
];

// ============================================================
// EMPLOYER SECTIONS
// ============================================================
const EMPLOYER_SECTIONS = [
{id:"A", icon:"🤝", color:"rgba(155,114,232,0.12)", title:"A. Bi-Partite Forums (Chapter II)",
items:[
{rule:"Rule 5",title:"Works Committee Constitution",cls:"wc",codeRef:"Sec 3",
desc:"Industrial establishments with 100+ workers MUST constitute Works Committee within prescribed time. Max 20 members. Equal representation of employer (nominated by employer) and workers (elected). Women workers' representation proportional to total women workforce. Term: 3 years. Meetings: at least once every 3 months.",
thresh:"100+ Workers",forms:[]},
{rule:"Rule 6",title:"Grievance Redressal Committee",cls:"gr",codeRef:"Sec 4",
desc:"Industrial establishments with 20+ workers MUST constitute Grievance Redressal Committee. Max 10 members. Equal employer-worker representation. Adequate women representation. Term: 3 years. Aggrieved worker may apply within 1 year of cause. Resolution within 30 days.",
thresh:"20+ Workers",forms:[]},
{rule:"Rule 7",title:"Grievance Application Procedure",cls:"gr",codeRef:"Sec 4",
desc:"Aggrieved employee files application before Grievance Committee with: name, designation, employee code/token, department, length of service, category, address, contact, grievance details, relief sought. Filed within 1 year of cause of action. Committee to resolve within 30 days.",
thresh:"All Establishments",forms:[]},
]},
{id:"B", icon:"🛡️", color:"rgba(46,111,237,0.12)", title:"B. Trade Union Recognition (Chapter III)",
items:[
{rule:"Rule 9",title:"Recognition of Negotiating Union/Council",cls:"tu",codeRef:"Sec 14",
desc:"Sole negotiating union: Trade Union with 51%+ membership of workers on muster roll. Multiple unions: negotiating council with unions having 20%+ workers. Verification: through Central Government-appointed Verification Officer via secret ballot. Term: 3-5 years.",
thresh:"All Industrial Establishments",forms:[]},
{rule:"Rule 39",title:"Protected Workers",cls:"tu",codeRef:"Sec 90",
desc:"Every registered Trade Union to inform employer by 30 April yearly: names and addresses of officers employed in establishment who should be recognized as Protected Workers. Maximum protected workers: 1% of total (min 5, max 100). Recognition valid 12 months.",
thresh:"All Establishments",forms:[]},
]},
{id:"C", icon:"📜", color:"rgba(232,160,32,0.12)", title:"C. Standing Orders (Chapter IV)",
items:[
{rule:"Rules 10-18",title:"Standing Orders Certification",cls:"so",codeRef:"Sec 28, Sec 29, Sec 30",
desc:"Industrial establishments with 300+ workers must adopt Standing Orders. EMPLOYER may: (a) Adopt Model Standing Orders 2026 - intimate Certifying Officer electronically; deemed certified if no observation in 30 days. (b) Submit draft Standing Orders for certification - statement with establishment details within 6 months.",
thresh:"300+ Workers",forms:["III"]},
{rule:"Rule 17",title:"Register of Standing Orders — FORM-III",cls:"so",codeRef:"Sec 34",
desc:"Certifying Officer maintains electronic Register (FORM-III) of all finally certified/deemed certified/adopted Model Standing Orders. Contains unique number, establishment name, nature, areas of operation, certification date, appeals, amendments.",
thresh:"300+ Workers",forms:["III"]},
{rule:"Rule 15",title:"Appeals against Standing Orders Order",cls:"so",codeRef:"Sec 32",
desc:"Employer/Trade Union/negotiating union/council/representative body may appeal Certifying Officer's order within 60 days. Memorandum in tabular form with reasons. Appellate Authority hears parties, disposes appeal.",
thresh:"300+ Workers",forms:[]},
{rule:"Sec 38",title:"Subsistence Allowance on Suspension",cls:"so",codeRef:"Sec 38",
desc:"Worker suspended pending investigation/inquiry into misconduct: inquiry ordinarily within 90 days. Subsistence allowance: 50% of wages for first 90 days of suspension; 75% for remaining period (if delay not worker's fault).",
thresh:"300+ Workers",forms:[]},
]},
{id:"D", icon:"📋", color:"rgba(240,120,50,0.12)", title:"D. Notice of Change (Chapter V) — FORM-IV",
items:[
{rule:"Rule 19",title:"Notice for Change in Service Conditions",cls:"con",codeRef:"Sec 40",
desc:"Employer intending to change service conditions on Third Schedule matters MUST give 21 days' notice in FORM-IV to affected workers electronically, by speed post, or in person. Notice uploaded on designated portal. Displayed conspicuously at notice board/electronic board at main entrance.",
thresh:"All Establishments",forms:["IV"]},
]},
{id:"E", icon:"⚖️", color:"rgba(30,205,232,0.12)", title:"E. Voluntary Arbitration (Chapter VI)",
items:[
{rule:"Rules 20-22",title:"Voluntary Arbitration Agreement — FORM-V & FORM-VI",cls:"arb",codeRef:"Sec 42",
desc:"Parties may refer industrial dispute to arbitration before reference to Tribunal. FORM-V: Tripartite arbitration agreement signed by employer, workers (Trade Union officer or 5 worker representatives), with arbitrator(s) written/electronic consent. Period: 60 days (extendable mutually).",
thresh:"All Establishments",forms:["V","VI"]},
]},
{id:"F", icon:"🏛️", color:"rgba(240,112,112,0.12)", title:"F. Strikes & Lockouts (Chapter VIII) — FORM-XI & XII",
items:[
{rule:"Rule 25",title:"Notice of Strike — FORM-XI",cls:"str",codeRef:"Sec 62",
desc:"Registered Trade Union (signed by Secretary) or 5 elected representatives (where no Trade Union) give 60-day notice in FORM-XI to employer. Copies to Conciliation Officer, Chief Labour Commissioner (Central), Secretary MoLE. Strike during conciliation/Tribunal proceedings prohibited.",
thresh:"All Establishments",forms:["XI"]},
{rule:"Rule 26",title:"Notice of Lock-out — FORM-XII",cls:"str",codeRef:"Sec 62",
desc:"Employer gives 60-day lock-out notice in FORM-XII to Secretary of every registered Trade Union by speed post/electronically. Copies to Conciliation Officer, CLC(C), Secretary MoLE. Must be displayed conspicuously at main entrance notice board.",
thresh:"All Establishments",forms:["XII"]},
]},
{id:"G", icon:"🚪", color:"rgba(46,204,154,0.12)", title:"G. Lay-off, Retrenchment & Closure (Chapter IX) — FORM-XIII",
items:[
{rule:"Rule 27",title:"Retrenchment Notice — FORM-XIII",cls:"lay",codeRef:"Sec 70",
desc:"Employer retrenching worker with 1+ year continuous service: serve prior notice in FORM-XIII to Central Government + Deputy CLC(C) by email/speed post within 3 days from worker notice date or wage payment date.",
thresh:"All Employers",forms:["XIII"]},
{rule:"Rule 28",title:"Re-employment of Retrenched Workers",cls:"lay",codeRef:"Sec 72",
desc:"Employer to prepare seniority list of retrenched category, post on notice board 7 days before retrenchment. On vacancy within 1 year: preference to retrenched citizens with seniority. Display vacancies 15 days before.",
thresh:"All Employers",forms:[]},
{rule:"Rule 29",title:"Closure Notice — FORM-XIII",cls:"lay",codeRef:"Sec 74",
desc:"Employer intending closure: 60-day notice in FORM-XIII to Central Government + Deputy CLC(C) by email/speed post. Copy to registered Trade Unions/authorized worker representatives. Notice with reasons.",
thresh:"All Employers",forms:["XIII"]},
{rule:"Sec 67",title:"Lay-off Compensation",cls:"lay",codeRef:"Sec 67",
desc:"Laid-off worker (other than badli/casual) with 1+ year continuous service: 50% of basic wages + DA for laid-off days (excluding weekly holidays). After 45 days of lay-off in any 12 months: no compensation if agreement to that effect.",
thresh:"All Employers (50+ Workers)",forms:[]},
]},
{id:"H", icon:"🏗️", color:"rgba(155,114,232,0.10)", title:"H. Special Provisions for 300+ Workers (Chapter X) — FORM-XIV",
items:[
{rule:"Rules 30-32",title:"Lay-off Permission — FORM-XIV",cls:"lay",codeRef:"Sec 78",
desc:"Industrial establishments with 300+ workers: PRIOR PERMISSION required for lay-off. FORM-XIV to Central Government 15 days before. Annexure-I: full establishment details. Annexure-II: affected workers. Government decision within 60 days (deemed granted otherwise). Review within 2 months.",
thresh:"300+ Workers",forms:["XIV"]},
{rule:"Rules 33-34",title:"Retrenchment Permission — FORM-XIV",cls:"lay",codeRef:"Sec 79",
desc:"300+ workers establishment: 3-month notice in writing OR wages in lieu + PRIOR PERMISSION for retrenchment via FORM-XIV electronically. 60 days before. Government decision within 60 days (deemed granted). Compensation: 15 days' average pay × completed years.",
thresh:"300+ Workers",forms:["XIV"]},
{rule:"Rules 35-36",title:"Closure Permission — FORM-XIV",cls:"lay",codeRef:"Sec 80",
desc:"300+ workers establishment intending closure: PRIOR PERMISSION via FORM-XIV, 90 days before intended closure. Government may grant/refuse within 60 days (deemed granted). Worker compensation: 15 days' average pay × completed years.",
thresh:"300+ Workers",forms:["XIV"]},
{rule:"Rule 37",title:"Worker Re-skilling Fund",cls:"lay",codeRef:"Sec 83",
desc:"On retrenchment, employer transfers 15 DAYS' LAST DRAWN WAGES of retrenched worker electronically within 10 DAYS to CLC(C)/DCLC(C)/RLC(C)/ALC(C) account. Office disburses to retrenched worker's bank account within 45 days for re-skilling.",
thresh:"All Employers",forms:[]},
]},
{id:"I", icon:"📁", color:"rgba(96,165,250,0.10)", title:"I. Records, Returns & Compliance",
items:[
{rule:"Rule 47",title:"Maintenance of Records & Registers",cls:"misc",codeRef:"Sec 99",
desc:"All records, registers, forms, notices, display boards required under Rules to be maintained in ELECTRONIC manner. Records to comply with retention requirements. Produced or shown to concerned authority on demand.",
thresh:"All Establishments",forms:[]},
{rule:"Sec 26",title:"Trade Union Annual Returns",cls:"misc",codeRef:"Sec 26",
desc:"Every registered Trade Union to forward annually to Registrar (on or before prescribed date) a general audited statement of receipts, expenditure, assets and liabilities for year ending 31 December. Alterations sent within 15 days.",
thresh:"All Trade Unions",forms:[]},
]},
{id:"J", icon:"🔨", color:"rgba(155,114,232,0.12)", title:"J. Compounding & Complaints (Chapters XIII-XIV)",
items:[
{rule:"Rule 38",title:"Compounding of Offences — FORM-XV",cls:"misc",codeRef:"Sec 89",
desc:"First-time offences under IR Code may be compounded. Compounding Officer sends FORM-XV (3 parts). PART-I: Notice with offence particulars, compounding amount (50% of max fine for fine-only; 75% for imprisonment up to 1 year). 15-day deadline. Stops prosecution.",
thresh:"All Establishments",forms:["XV"]},
{rule:"Rule 40",title:"Complaint by Aggrieved Employee — FORM-XVI",cls:"misc",codeRef:"Sec 91",
desc:"Aggrieved employee files complaint in FORM-XVI under Section 91 against contravention of Section 90. Filed before Conciliation Officer/Arbitrator/Tribunal/National Industrial Tribunal. Electronic or speed post.",
thresh:"All Establishments",forms:["XVI"]},
]},
];

// ============================================================
// FACT TABLE
// ============================================================
const FACT_TABLE = [
{sec:"3",r:"5",area:"Works Committee",thresh:"100+ Workers",key:"Max 20 members; equal representation; women representation; meet every 3 months; term 3 years",ch:"II"},
{sec:"4",r:"6",area:"Grievance Redressal Committee",thresh:"20+ Workers",key:"Max 10 members; equal representation; women adequate; resolve within 30 days; term 3 years",ch:"II"},
{sec:"4",r:"7",area:"Grievance Application",thresh:"All",key:"Worker files with name, code, dept, service, grievance, relief sought; within 1 year of cause",ch:"II"},
{sec:"4",r:"8",area:"Conciliation after Grievance Failure",thresh:"All",key:"Within 60 days of decision or 30-day expiry; online MoLE portal through Trade Union",ch:"II"},
{sec:"14",r:"9",area:"Trade Union Recognition",thresh:"All Industrial Estbs",key:"Sole union: 51%+ membership; multi-union: 20%+ for council; verification by secret ballot; 3-5 year term",ch:"III"},
{sec:"28-30",r:"10-14",area:"Standing Orders Certification",thresh:"300+ Workers",key:"Adopt Model SO or submit draft within 6 months; certification within 60 days; deemed certified if Model adopted",ch:"IV"},
{sec:"32",r:"15",area:"Appeal against SO Order",thresh:"300+ Workers",key:"60-day appeal to Appellate Authority; tabular memorandum; decision final",ch:"IV"},
{sec:"33",r:"16",area:"Service of SO Order & Text",thresh:"300+ Workers",key:"Order served within 3 days; text in Hindi/English/local; entrance + portal display",ch:"IV"},
{sec:"34",r:"17",area:"Register of Standing Orders",thresh:"300+ Workers",key:"FORM-III electronic register; unique number; certified copy ₹2/page payable electronically",ch:"IV"},
{sec:"35",r:"18",area:"Modification of Standing Orders",thresh:"300+ Workers",key:"Not modifiable for 6 months; same certification procedure; agreement may modify earlier",ch:"IV"},
{sec:"38",r:"—",area:"Subsistence Allowance",thresh:"300+ Workers",key:"Suspension: 50% wages first 90 days; 75% thereafter (if delay not worker's fault)",ch:"IV"},
{sec:"40",r:"19",area:"Notice of Change",thresh:"All",key:"21 days notice in Form-IV; Third Schedule matters; portal display; copy to Trade Union",ch:"V"},
{sec:"42",r:"20-22",area:"Voluntary Arbitration",thresh:"All",key:"Form-V agreement; arbitrator consent; 60-day default period; Form-VI worker authorization",ch:"VI"},
{sec:"2(zi), 53",r:"4",area:"Settlement Memorandum",thresh:"All",key:"Form-I signed by parties; conciliation officer signs if during conciliation; portal entry",ch:"VII"},
{sec:"43, 53",r:"23",area:"Conciliation Proceedings",thresh:"All",key:"Designated portal entry; affidavit evidence; settlement report on portal within 7 days; failure report within 45 days",ch:"VII"},
{sec:"59",r:"24",area:"Recovery of Money Due",thresh:"All",key:"Form-VII (worker) / Form-VIII (assignee/heir); demand notice required 15 days prior",ch:"VII"},
{sec:"59",r:"24",area:"Benefit Valuation by Tribunal",thresh:"All",key:"Form-IX (worker) / Form-X (heir) to Tribunal; decision within 3 months",ch:"VII"},
{sec:"59",r:"48-50",area:"Tribunal Commissioner",thresh:"All",key:"Industry expert / retired judge / magistrate / Registrar; fee by Tribunal; report within specified time",ch:"VII"},
{sec:"62",r:"25",area:"Strike Notice",thresh:"All",key:"Form-XI; 60-day notice; signed by Union Secretary or 5 representatives; copies to authorities",ch:"VIII"},
{sec:"62",r:"26",area:"Lockout Notice",thresh:"All",key:"Form-XII; 60-day notice; conspicuous display; copies to Conciliation Officer/CLC(C)/MoLE",ch:"VIII"},
{sec:"67",r:"—",area:"Lay-off Compensation",thresh:"50+ Workers",key:"50% basic wages + DA; 1+ year continuous service; weekly holidays excluded; after 45 days no comp if agreement",ch:"IX"},
{sec:"70",r:"27",area:"Retrenchment Notice & Compensation",thresh:"All",key:"Form-XIII; 30-day notice to Government + DCLC(C); 1 month worker notice or wages; 15 days' avg pay × completed years",ch:"IX"},
{sec:"72",r:"28",area:"Re-employment Preference",thresh:"All",key:"Seniority list 7 days before retrenchment; preference for citizens within 1 year; 15-day vacancy notice",ch:"IX"},
{sec:"74",r:"29",area:"Closure Notice (Ch IX)",thresh:"50+ Workers",key:"Form-XIII; 60-day notice; reasons; copy to Trade Unions/representatives",ch:"IX"},
{sec:"78",r:"30-32",area:"Lay-off Permission (Ch X)",thresh:"300+ Workers",key:"Form-XIV; 15-day prior permission; mines 30 days; Government decides in 60 days (deemed granted); review within 2 months",ch:"X"},
{sec:"79",r:"33-34",area:"Retrenchment Permission (Ch X)",thresh:"300+ Workers",key:"Form-XIV; 3-month notice + 60-day prior permission; comprehensive Annexures I & II; 15 days' avg pay × years",ch:"X"},
{sec:"80",r:"35-36",area:"Closure Permission (Ch X)",thresh:"300+ Workers",key:"Form-XIV; 90-day prior permission; Government decides in 60 days; review available; 15 days' avg pay × years",ch:"X"},
{sec:"83",r:"37",area:"Worker Re-skilling Fund",thresh:"All Employers",key:"15 days last wages within 10 days of retrenchment to CLC(C); disbursed in 45 days to worker account",ch:"XI"},
{sec:"85",r:"44",area:"Penalty Enquiry by Officer",thresh:"All",key:"Under Secretary level officer; video conferencing allowed; max 3 adjournments; CPC applies",ch:"XIII"},
{sec:"89",r:"38",area:"Compounding of Offences",thresh:"All",key:"Form-XV (3 parts); first-time offences; 50%/75% of max fine; 15-day deposit; stops prosecution",ch:"XIII"},
{sec:"90",r:"39",area:"Protected Workers",thresh:"All",key:"1% of total workers (min 5, max 100); Union informs by 30 April; recognition within 15 days; 12 months validity",ch:"XIV"},
{sec:"91",r:"40",area:"Aggrieved Employee Complaint",thresh:"All",key:"Form-XVI to authority; electronic/speed post; verification by complainant",ch:"XIV"},
{sec:"94",r:"41-43",area:"Representation Authorization",thresh:"All",key:"Form-VI; non-union workers authorize Union officer or co-worker; non-association employers similarly; binding on principal",ch:"XIV"},
{sec:"99",r:"46-47",area:"Records & Communication",thresh:"All",key:"Electronic maintenance of all records/registers/forms; email/website specification in letterheads",ch:"XIV"},
];

const TL_DATA = [
{date:"28 Sep 2020",title:"Industrial Relations Code, 2020 Enacted",sub:"Act No. 35 of 2020 passed by Parliament, consolidating 3 earlier labour laws: Trade Unions Act 1926, Industrial Employment (Standing Orders) Act 1946, Industrial Disputes Act 1947. 104 sections in 14 Chapters.",color:"#9B72E8"},
{date:"21 Nov 2025",title:"Code Brought into Force — S.O. 5320(E)",sub:"Industrial Relations Code, 2020 brought into force on 21 November 2025 via Notification S.O. 5320(E) by Central Government under Section 1(3).",color:"#2ECC9A"},
{date:"30 Dec 2025",title:"Draft Central Rules Published — G.S.R. 930(E)",sub:"Draft Industrial Relations (Central) Rules, 2025 published in Official Gazette for public comments with 30-day window for objections and suggestions from all stakeholders.",color:"#E8A020"},
{date:"29 Jan 2026",title:"Public Comment Period Closed",sub:"30-day objection/suggestion period ended. Comments from employers, worker unions, trade bodies, and individuals duly considered by the Ministry of Labour & Employment.",color:"#F07070"},
{date:"8 May 2026",title:"✅ Final Rules Notified — G.S.R. 342(E)",sub:"Industrial Relations (Central) Rules, 2026 notified in Official Gazette with 50 Rules across 13 Chapters and 16 prescribed Forms (FORM-I to FORM-XVI). Rules effective from date of publication.",color:"#2ECC9A"},
{date:"30 Apr (Annual)",title:"📋 Trade Union Officer List (Rule 39 / Sec 90)",sub:"Every registered Trade Union to inform employer by 30 April yearly: names and addresses of officers employed in establishment for recognition as Protected Workers. Max 1% of workers (min 5, max 100).",color:"#2E6FED"},
{date:"Anytime",title:"⚠️ 60-Day Strike/Lockout Notice (Rules 25-26 / Sec 62)",sub:"Mandatory 60-day notice for any strike (Form-XI by Trade Union/5 representatives) or lockout (Form-XII by employer). Copies to Conciliation Officer, CLC(C), Secretary MoLE.",color:"#E858A8"},
{date:"On Retrenchment",title:"🔄 Worker Re-skilling Fund (Rule 37 / Sec 83)",sub:"15 days' last drawn wages transferred electronically within 10 DAYS of retrenchment to CLC(C)/DCLC(C)/RLC(C)/ALC(C) accounts. Disbursed to worker accounts within 45 days for re-skilling.",color:"#2ECC9A"},
{date:"15/60/90 Days",title:"📁 Permission Window — 300+ Workers (Rules 30-36 / Sec 78-80)",sub:"Industrial establishments with 300+ workers: Lay-off permission 15 days before (Sec 78); Retrenchment 60 days before (Sec 79); Closure 90 days before (Sec 80) in FORM-XIV with Annexures I & II to Central Government.",color:"#F07070"},
];

const CAL_EVENTS = [
{title:"IR Code 2020 — In Force",date:"20251121",desc:"S.O. 5320(E) — Industrial Relations Code 2020 brought into force.",id:"ce0"},
{title:"IR Rules 2026 — Effective Date",date:"20260508",desc:"G.S.R. 342(E) — Industrial Relations (Central) Rules 2026 (50 Rules, 16 Forms) came into force.",id:"ce1"},
{title:"Trade Union Protected Workers List (Rule 39)",date:"20270430",desc:"Trade Unions to inform employer by 30 April: officers' list for Protected Worker recognition.",id:"ce2"},
{title:"60-Day Strike/Lockout Notice (Rules 25-26)",date:"20260801",desc:"Sample reminder: ensure 60-day Form-XI/XII notice before any strike or lockout.",id:"ce3"},
{title:"Worker Re-skilling Fund Transfer (Rule 37)",date:"20260901",desc:"On retrenchment: 15 days' wages transferred electronically within 10 days to CLC(C).",id:"ce4"},
{title:"Trade Union Annual Returns (Sec 26)",date:"20270228",desc:"Trade Unions annual general statement to Registrar for year ending 31 December.",id:"ce5"},
];

// ============================================================
// SECTION RELATIONS MAPPING ENGINE
// ============================================================
const sectionRelations = {};
function initSectionRelations() {
  CODE_SECTIONS.forEach(s => { sectionRelations[s.sec] = { rules: [], forms: [] }; });
  RULES.forEach(r => {
    const secNums = (r.codeRef || "").match(/Sec\s+(\d+)/gi) || [];
    const seen = new Set();
    secNums.forEach(m => {
      const num = m.replace(/Sec\s+/i, "");
      const key = num + "|" + r.r;
      if (sectionRelations[num] && !seen.has(key)) {
        sectionRelations[num].rules.push({ r: r.r, title: r.t });
        seen.add(key);
      }
    });
  });
  FORMS_DATA.forEach(f => {
    const secNums = (f.codeRef || "").match(/Sec\s+(\d+)/gi) || [];
    const seen = new Set();
    secNums.forEach(m => {
      const num = m.replace(/Sec\s+/i, "");
      const key = num + "|" + f.n;
      if (sectionRelations[num] && !seen.has(key)) {
        sectionRelations[num].forms.push({ n: f.n, title: f.title });
        seen.add(key);
      }
    });
  });
}

// ============================================================
// ✅ DETAIL MODAL — Drive link button added
// ============================================================
function openDetailModal(type, id) {
  let content = '';
  if (type === 'rule') {
    const rule = RULES.find(r => String(r.r) === String(id));
    if (!rule) return;
    content = `
      <div class="detail-header">
        <h3>📋 Rule ${rule.r} — ${rule.t}</h3>
        <div class="detail-meta">
          <span>Chapter ${rule.ch}</span>
          <span class="tpill ${getCatPill(rule.c)}">${rule.c}</span>
          <span>👥 ${rule.thresh}</span>
          <span>📖 ${rule.codeRef}</span>
        </div>
      </div>
      <div class="detail-desc">${rule.t}</div>
      <div style="font-size:12px;color:var(--text3);margin-top:8px;">📅 Notified: 08 May 2026</div>
    `;
  } else if (type === 'form') {
    const form = FORMS_DATA.find(f => String(f.n) === String(id));
    if (!form) return;
    const fieldsHtml = form.fields && form.fields.length
      ? `<div class="detail-fields"><h4>📝 Fields / Data Points</h4><ul>${form.fields.map(f => `<li>${f}</li>`).join('')}</ul></div>`
      : '';
    // ✅ Drive button in modal
    const driveBtnHtml = form.driveLink
      ? `<a href="${form.driveLink}" target="_blank" rel="noopener noreferrer" class="detail-drive-btn">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
           📄 Open FORM-${form.n} (Google Drive)
         </a>`
      : '';
    content = `
      <div class="detail-header">
        <h3>📄 FORM-${form.n} — ${form.title}</h3>
        <div class="detail-meta">
          <span class="tpill ${getCatPillClass(form.cat)}">${form.cat}</span>
          <span>📌 ${form.ruleRef} · ${form.codeRef}</span>
          <span>👤 ${form.who}</span>
          <span>⏰ ${form.deadline}</span>
        </div>
      </div>
      <div class="detail-desc">${form.desc}</div>
      ${fieldsHtml}
      <div style="font-size:12px;color:var(--text3);margin-top:8px;">📤 Filed By: ${form.filedBy}</div>
      ${driveBtnHtml}
    `;
  }
  document.getElementById('detailContent').innerHTML = content;
  document.getElementById('detailOverlay').classList.add('open');
}

function closeDetailModal() {
  document.getElementById('detailOverlay').classList.remove('open');
}

// ============================================================
// THEME
// ============================================================
function toggleTheme(){
  const h=document.documentElement;
  const isDark=h.getAttribute('data-theme')==='dark';
  h.setAttribute('data-theme',isDark?'light':'dark');
  document.getElementById('themeBtn').textContent=isDark?'🌙 Dark':'☀️ Light';
}

// ============================================================
// TABS
// ============================================================
function showTab(id,btn){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  btn.classList.add('active');
}

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animCounters(){
  const targets=[[s1,104],[s2,50],[s3,16],[s4,3],[s5,20],[s6,51]];
  targets.forEach(([el,target])=>{
    let cur=0;
    const step=Math.ceil(target/40);
    const t=setInterval(()=>{
      cur=Math.min(cur+step,target);
      el.textContent=Math.floor(cur);
      if(cur>=target)clearInterval(t);
    },28);
  });
}
const s1=document.getElementById('s1'),s2=document.getElementById('s2'),s3=document.getElementById('s3'),
      s4=document.getElementById('s4'),s5=document.getElementById('s5'),s6=document.getElementById('s6');

// ============================================================
// CHARTS
// ============================================================
const CCOLORS=['#2E6FED','#F07070','#E8A020','#E858A8','#F07832','#1ECDE8','#2ECC9A','#9B72E8','#60A5FA','#FBBF24','#A78BFA','#34D399','#FB923C','#F472B6'];
function initCharts(){
  Chart.defaults.font.family="'Sora',system-ui,sans-serif";
  Chart.defaults.color='#7BA8CC';
  
  const chCount={};
  CODE_SECTIONS.forEach(s=>{chCount[s.ch]=(chCount[s.ch]||0)+1;});
  const chLabels=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV'];
  const chData=chLabels.map(c=>chCount[c]||0);
  new Chart(document.getElementById('chapterChart'),{
    type:'bar',
    data:{labels:chLabels.map(c=>'Ch.'+c),datasets:[{label:'Sections',data:chData,backgroundColor:chLabels.map((_,i)=>`hsl(${210+i*8},65%,${50+i}%)`),borderRadius:7,borderSkipped:false}]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#7BA8CC',font:{size:9}},grid:{color:'rgba(255,255,255,0.04)'}},y:{ticks:{color:'#7BA8CC',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'},beginAtZero:true}}}
  });
  const leg=document.getElementById('chapterLegend');
  leg.innerHTML=chLabels.map((c,i)=>`<div class="leg-item"><div class="leg-dot" style="background:hsl(${210+i*8},65%,${50+i}%)"></div><div class="leg-lbl">Ch.${c}</div><div class="leg-n">${chData[i]}</div><div class="leg-pct">${chData[i]?((chData[i]/104)*100).toFixed(1):0}%</div></div>`).join('');
  
  const rc={};RULES.forEach(r=>{rc[r.c]=(rc[r.c]||0)+1;});
  const rkeys=Object.keys(rc).sort((a,b)=>rc[b]-rc[a]);
  const rvals=rkeys.map(k=>rc[k]);
  const rtot=rvals.reduce((a,b)=>a+b,0);
  new Chart(document.getElementById('rulesCatChart'),{
    type:'doughnut',
    data:{labels:rkeys,datasets:[{data:rvals,backgroundColor:CCOLORS,borderWidth:3,borderColor:getComputedStyle(document.documentElement).getPropertyValue('--card')||'#0C1A30',hoverOffset:8}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'62%',
      plugins:{legend:{display:false},tooltip:{callbacks:{label:(ctx)=>` ${ctx.label}: ${ctx.parsed} rules (${((ctx.parsed/rtot)*100).toFixed(1)}%)`}}}}
  });
  
  const td=[
    {l:'All Establishments (general)',v:50,c:'#9B72E8'},
    {l:'20+ Workers (Grievance Committee)',v:1,c:'#F07070'},
    {l:'50+ Workers (Ch IX Lay-off/Closure)',v:3,c:'#60A5FA'},
    {l:'100+ Workers (Works Committee)',v:1,c:'#2E6FED'},
    {l:'300+ Workers (Standing Orders & Ch X)',v:18,c:'#E8A020'},
    {l:'All Industrial Establishments (Trade Unions)',v:23,c:'#1ECDE8'},
    {l:'Mines (Special Lay-off Permission)',v:1,c:'#F07832'},
  ];
  new Chart(document.getElementById('thresholdChart'),{
    type:'bar',
    data:{labels:td.map(d=>d.l),datasets:[{label:'Applicable Sections',data:td.map(d=>d.v),backgroundColor:td.map(d=>d.c),borderRadius:8,borderSkipped:false}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#7BA8CC',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'},beginAtZero:true},y:{ticks:{color:'#7BA8CC',font:{size:10}},grid:{display:false}}}}
  });
  
  new Chart(document.getElementById('noticeChart'),{
    type:'bar',
    data:{
      labels:['Strike Notice (Sec 62)','Lockout Notice (Sec 62)','Service Change (Sec 40)','Retrenchment Ch IX (Sec 70)','Lay-off Permission Ch X (Sec 78)','Retrenchment Permission Ch X (Sec 79)','Closure Ch IX (Sec 74)','Closure Permission Ch X (Sec 80)'],
      datasets:[{label:'Days',data:[60,60,21,30,15,60,60,90],backgroundColor:['#E858A8','#E858A8','#F07832','#2ECC9A','#1ECDE8','#1ECDE8','#F07070','#F07070'],borderRadius:7}]
    },
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#7BA8CC',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'},beginAtZero:true},y:{ticks:{color:'#7BA8CC',font:{size:9}},grid:{display:false}}}}
  });
  
  new Chart(document.getElementById('radarChart'),{
    type:'radar',
    data:{
      labels:['Trade Unions','Standing Orders','Works Committee','Grievance','Strikes/Lockouts','Lay-off/Closure','Arbitration','Conciliation/Tribunal'],
      datasets:[
        {label:'Code Sections',data:[23,12,1,1,3,18,1,19],fill:true,backgroundColor:'rgba(46,111,237,0.18)',borderColor:'#2E6FED',pointBackgroundColor:'#2E6FED',pointRadius:4,borderWidth:2},
        {label:'Central Rules',data:[2,9,1,3,2,11,3,3],fill:true,backgroundColor:'rgba(232,160,32,0.12)',borderColor:'#E8A020',pointBackgroundColor:'#E8A020',pointRadius:4,borderWidth:2}
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      scales:{r:{ticks:{color:'#7BA8CC',backdropColor:'transparent',font:{size:9}},grid:{color:'rgba(255,255,255,0.08)'},pointLabels:{color:'#7BA8CC',font:{size:10}}}},
      plugins:{legend:{labels:{color:'#7BA8CC',font:{size:11},boxWidth:12}}}}
  });
  
  const fc={};FORMS_DATA.forEach(f=>{fc[f.cat]=(fc[f.cat]||0)+1;});
  const fkeys=Object.keys(fc).sort((a,b)=>fc[b]-fc[a]);
  const fvals=fkeys.map(k=>fc[k]);
  new Chart(document.getElementById('formsChart'),{
    type:'doughnut',
    data:{labels:fkeys.map(k=>`${k} (${fc[k]})`),datasets:[{data:fvals,backgroundColor:CCOLORS,borderWidth:3,borderColor:'#0C1A30',hoverOffset:6}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'55%',
      plugins:{legend:{position:'bottom',labels:{color:'#7BA8CC',font:{size:9},boxWidth:10,padding:8}},
        tooltip:{callbacks:{label:(ctx)=>` ${ctx.label}: ${ctx.parsed} forms`}}}}
  });
}

// ============================================================
// CODE SECTIONS TABLE
// ============================================================
let codeFilt='all',codePage=1,codePerPage=25,codeData=[...CODE_SECTIONS];
function setCodeFilt(f,btn){
  codeFilt=f;codePage=1;
  document.querySelectorAll('#panel-code .fbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  filterCode();
}
function filterCode(){
  const q=(document.getElementById('codeSrch').value||'').toLowerCase();
  codePage=1;
  codeData=CODE_SECTIONS.filter(s=>{
    const mf=codeFilt==='all'||s.ch===codeFilt;
    const ms=!q||s.sec.includes(q)||s.title.toLowerCase().includes(q)||s.provision.toLowerCase().includes(q)||s.app.toLowerCase().includes(q)||s.ch.toLowerCase().includes(q);
    return mf&&ms;
  });
  renderCode();
}
function renderCode(){
  const total=codeData.length;
  const pages=Math.max(1,Math.ceil(total/codePerPage));
  if(codePage>pages)codePage=pages;
  const start=(codePage-1)*codePerPage;
  const slice=codeData.slice(start,start+codePerPage);
  document.getElementById('codeTbody').innerHTML=slice.map(s=>{
    const rel = sectionRelations[s.sec] || { rules: [], forms: [] };
    const rulesHtml = rel.rules.length
    ? rel.rules.map(r => `<span class="sec-pill rule-pill clickable" data-type="rule" data-id="${r.r}" title="${r.title.replace(/"/g,'&quot;')}">Rule ${r.r}</span>`).join('')
    : '<span class="empty-link">—</span>';
    const formsHtml = rel.forms.length
    ? rel.forms.map(f => `<span class="sec-pill form-pill clickable" data-type="form" data-id="${f.n}" title="${f.title.replace(/"/g,'&quot;')}">Form ${f.n}</span>`).join('')
    : '<span class="empty-link">—</span>';
    return `<tr>
      <td class="trule">Sec ${s.sec}</td>
      <td class="tch">Ch.${s.ch}</td>
      <td style="max-width:340px;line-height:1.5;font-size:12px;">${s.title}</td>
      <td style="font-size:11px;color:var(--text3);">${s.provision}</td>
      <td><span style="padding:2px 8px;border-radius:20px;font-size:10px;background:rgba(46,111,237,0.12);color:#5A96F8;font-weight:700;">${s.app}</span></td>
      <td>${rulesHtml}</td>
      <td>${formsHtml}</td>
    </tr>`;
  }).join('');
  document.getElementById('sectionCount').textContent=`Showing ${start+1}–${Math.min(start+codePerPage,total)} of ${total}`;
  document.getElementById('codePageInfo').textContent=`Page ${codePage} of ${pages}`;
  let btns='';
  if(codePage>1)btns+=`<button class="pb" onclick="goCodeP(${codePage-1})">← Prev</button>`;
  const sp=Math.max(1,codePage-2),ep=Math.min(pages,codePage+2);
  for(let i=sp;i<=ep;i++)btns+=`<button class="pb ${i===codePage?'on':''}" onclick="goCodeP(${i})">${i}</button>`;
  if(codePage<pages)btns+=`<button class="pb" onclick="goCodeP(${codePage+1})">Next →</button>`;
  document.getElementById('codePageBtns').innerHTML=btns;
}
function goCodeP(n){codePage=n;renderCode();}

// ============================================================
// EMPLOYER SECTIONS
// ============================================================
function renderEmployer(){
  const el=document.getElementById('employerSections');
  el.innerHTML=EMPLOYER_SECTIONS.map(sec=>`
    <div class="sec-head">
      <div class="sec-icon" style="background:${sec.color}">${sec.icon}</div>
      <div class="sec-title">${sec.title}</div>
      <div class="sec-cnt">${sec.items.length} Item${sec.items.length>1?'s':''}</div>
    </div>
    <div class="cgrid">
      ${sec.items.map(it=>`
        <div class="cc ${it.cls}">
          <div class="cc-rule">${it.rule} · ${it.codeRef}</div>
          <div class="cc-title">${it.title}</div>
          <div class="cc-desc">${it.desc}</div>
          <div class="cc-thresh">👥 ${it.thresh}</div>
          ${it.forms.length?`<div class="cc-forms">${it.forms.map(f=>`<span class="fpill">FORM-${f}</span>`).join('')}</div>`:''}
        </div>`).join('')}
    </div>`).join('');
  document.getElementById('factTbody').innerHTML=FACT_TABLE.map(r=>`
    <tr>
      <td class="trule">Sec ${r.sec}</td>
      <td class="trule">${r.r==='—'?'—':'Rule '+r.r}</td>
      <td style="font-size:12px;font-weight:600;">${r.area}</td>
      <td><span style="padding:2px 8px;border-radius:20px;font-size:10px;background:rgba(46,111,237,0.12);color:#5A96F8;font-weight:700;">${r.thresh}</span></td>
      <td style="font-size:11px;color:var(--text2);line-height:1.5;max-width:300px;">${r.key}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--purple2);">Ch. ${r.ch}</td>
    </tr>`).join('');
}

// ============================================================
// RULES TABLE
// ============================================================
let cFilt='all',cPage=1,perPage=25,fData=[...RULES];
function getCatPill(c){
  const m={
    'Trade Union':'p-tu','Standing Orders':'p-so','Works Committee':'p-wc',
    'Grievance':'p-gr','Conciliation':'p-con','Strikes':'p-str',
    'Lay-off/Closure':'p-lay','Arbitration':'p-arb','Compounding':'p-com',
    'Notice of Change':'p-misc','Recovery':'p-misc','Misc':'p-ot','Preliminary':'p-ot'
  };
  return m[c]||'p-ot';
}
function setFilt(f,btn){
  cFilt=f;cPage=1;
  document.querySelectorAll('#panel-rules .fbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  doFilter();
}
function doFilter(){
  const q=(document.getElementById('srchInp').value||'').toLowerCase();
  cPage=1;
  fData=RULES.filter(r=>{
    const mf=cFilt==='all'||r.c.toLowerCase().includes(cFilt.toLowerCase());
    const ms=!q||r.r.includes(q)||r.t.toLowerCase().includes(q)||r.c.toLowerCase().includes(q)||r.thresh.toLowerCase().includes(q)||r.ch.toLowerCase().includes(q)||(r.codeRef||'').toLowerCase().includes(q);
    return mf&&ms;
  });
  renderRules();
}
function renderRules(){
  const total = fData.length;
  const pages = Math.max(1, Math.ceil(total/perPage));
  if(cPage > pages) cPage = pages;
  const start = (cPage-1)*perPage;
  const slice = fData.slice(start, start+perPage);
  document.getElementById('rulesTbody').innerHTML = slice.map(r => `
    <tr style="cursor:pointer;" onclick="openDetailModal('rule','${r.r}')">
      <td class="trule">Rule ${r.r}</td>
      <td class="tch">Ch.${r.ch}</td>
      <td style="max-width:340px;line-height:1.5;font-size:12px;">${r.t}</td>
      <td><span class="tpill ${getCatPill(r.c)}">${r.c}</span></td>
      <td style="font-size:11px;color:var(--text3);">${r.thresh}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold);white-space:nowrap;">${r.codeRef || '—'}</td>
      <td style="font-size:11px;color:var(--text3);white-space:nowrap;">${r.date || '08 May 2026'}</td>
    </tr>
  `).join('');
  document.getElementById('rowCount').textContent = `Showing ${start+1}–${Math.min(start+perPage,total)} of ${total}`;
  document.getElementById('pageInfo').textContent = `Page ${cPage} of ${pages}`;
  let btns = '';
  if(cPage > 1) btns += `<button class="pb" onclick="goP(${cPage-1})">← Prev</button>`;
  const sp = Math.max(1, cPage-2), ep = Math.min(pages, cPage+2);
  for(let i = sp; i <= ep; i++) btns += `<button class="pb ${i===cPage?'on':''}" onclick="goP(${i})">${i}</button>`;
  if(cPage < pages) btns += `<button class="pb" onclick="goP(${cPage+1})">Next →</button>`;
  document.getElementById('pageBtns').innerHTML = btns;
}
function goP(n){cPage=n;renderRules();}

// ============================================================
// FORMS — ✅ Cards now open Drive link directly on click
// ============================================================
let formFilt='all';
let filteredForms=[...FORMS_DATA];

function getCatPillClass(cat){
  const m={
    'Settlement':'p-tu','Tribunal':'p-arb','Standing Orders':'p-so',
    'Notice':'p-misc','Arbitration':'p-arb','Recovery':'p-lay',
    'Strike/Lockout':'p-gr','Retrenchment':'p-so','Compounding':'p-com',
    'Complaint':'p-misc'
  };
  return m[cat]||'p-ot';
}

function setFormFilt(f,btn){
  formFilt=f;
  document.querySelectorAll('#panel-forms .fbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  filterForms();
}

function filterForms(){
  const q=(document.getElementById('formSrch').value||'').toLowerCase();
  filteredForms=FORMS_DATA.filter(f=>{
    const mf=formFilt==='all'||f.cat===formFilt;
    const ms=!q||f.n.toLowerCase().includes(q)||f.title.toLowerCase().includes(q)||f.cat.toLowerCase().includes(q)||f.ruleRef.toLowerCase().includes(q)||f.desc.toLowerCase().includes(q)||(f.codeRef||'').toLowerCase().includes(q)||(f.fields||[]).some(x=>x.toLowerCase().includes(q));
    return mf&&ms;
  });
  renderForms();
}

function renderForms(){
  const grid=document.getElementById('formsGrid');
  if(!filteredForms.length){
    grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--text3);">No forms match your filter.</div>`;
    return;
  }
  grid.innerHTML=filteredForms.map(f=>{
    return `
      <div class="fcard-master" style="cursor:pointer;" onclick="handleFormCardClick(event, '${f.n}', '${f.driveLink || ''}')">
        <div class="fcard-top">
          <div class="fcard-num-badge" style="background:${f.bg};color:${f.cc};border:1.5px solid ${f.cc}44;">
            <span class="fn-form">FORM</span>
            <span class="fn-num">${f.n}</span>
          </div>
          <div class="fcard-header">
            <div class="fcard-cat-pill tpill ${getCatPillClass(f.cat)}">${f.cat}</div>
            <div class="fcard-title">${f.title}</div>
          </div>
        </div>
        <div class="fcard-body">
          <div class="fcard-rule-ref">📌 <code>${f.ruleRef} · ${f.codeRef}</code></div>
          <div class="fcard-desc">${f.desc.length > 180 ? f.desc.substring(0, 180) + '...' : f.desc}</div>
        </div>
        <div class="fcard-footer">
          <div class="fcard-who">👤 ${f.filedBy}</div>
          <div class="fcard-deadline" style="color:${f.cc};">⏰ ${f.deadline}</div>
          ${f.driveLink ? `<div class="fcard-open-badge" style="color:${f.cc};border-color:${f.cc}44;">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Open PDF
          </div>` : ''}
        </div>
      </div>`;
  }).join('');
}

// ✅ Form card click: opens Drive link directly in new tab
function handleFormCardClick(event, formNum, driveLink) {
  if (driveLink) {
    window.open(driveLink, '_blank', 'noopener,noreferrer');
  } else {
    openDetailModal('form', formNum);
  }
}

// ============================================================
// TIMELINE
// ============================================================
function renderTimeline(){
  document.getElementById('tlContent').innerHTML=TL_DATA.map(e=>`
    <div class="tlrow">
      <div class="tldot" style="background:${e.color};box-shadow:0 0 12px ${e.color}88;"></div>
      <div>
        <div class="tldate">${e.date}</div>
        <div class="tltitle">${e.title}</div>
        <div class="tlsub">${e.sub}</div>
      </div>
    </div>`).join('');
}

// ============================================================
// CALENDAR MODAL
// ============================================================
function openCal(){document.getElementById('calOverlay').classList.add('open');renderCalEvs();}
function closeCal(){document.getElementById('calOverlay').classList.remove('open');}
function renderCalEvs(){
  document.getElementById('calEvs').innerHTML=CAL_EVENTS.map(e=>`
    <div class="mev">
      <div><div class="mev-t">${e.title}</div><div class="mev-d">${e.date.replace(/(\d{4})(\d{2})(\d{2})/,'$3/$2/$1')}</div></div>
      <input type="checkbox" id="${e.id}" checked style="accent-color:#2E6FED;width:16px;height:16px;">
    </div>`).join('');
}
function addCal(){
  const sel=CAL_EVENTS.filter(e=>document.getElementById(e.id).checked);
  if(!sel.length){alert('Select at least one event.');return;}
  sel.forEach(e=>window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&dates=${e.date}/${e.date}&details=${encodeURIComponent(e.desc)}`,'_blank'));
  closeCal();
}

// ============================================================
// EXPORTS
// ============================================================
function exportCSV(){
  const h = ['Rule', 'Chapter', 'Title', 'Category', 'Threshold', 'Code Reference', 'Notification Date'];
  const rows = fData.map(r => [
    'Rule '+r.r, 'Chapter '+r.ch,
    '"'+r.t.replace(/"/g,'""')+'"',
    r.c, r.thresh,
    '"'+(r.codeRef||'').replace(/"/g,'""')+'"',
    r.date || '08 May 2026'
  ]);
  const csv = [h, ...rows].map(r => r.join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'}));
  a.download = 'IR_Rules_2026_All_Rules.csv';
  a.click();
}

function exportCodeCSV(){
  const h=['Section','Chapter','Title','Key Provision','Applicability','Linked Rules','Linked Forms'];
  const rows=codeData.map(s=>{
    const rel = sectionRelations[s.sec] || { rules: [], forms: [] };
    const rList = rel.rules.map(x => `Rule ${x.r}`).join('; ') || '—';
    const fList = rel.forms.map(x => `Form ${x.n}`).join('; ') || '—';
    return ['Section '+s.sec,'Chapter '+s.ch,'"'+s.title.replace(/"/g,'""')+'"','"'+s.provision.replace(/"/g,'""')+'"',s.app,'"'+rList+'"','"'+fList+'"'];
  });
  const csv=[h,...rows].map(r=>r.join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='IR_Code_2020_All_Sections.csv';a.click();
}

function exportFactCSV(){
  const h=['Code Sec.','Rule','Area','Threshold','Key Requirement','Chapter'];
  const rows=FACT_TABLE.map(r=>[r.sec,r.r,'"'+r.area+'"',r.thresh,'"'+r.key.replace(/"/g,'""')+'"','Ch.'+r.ch]);
  const csv=[h,...rows].map(r=>r.join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='IR_Rules_2026_Employer_Compliance.csv';a.click();
}

// ============================================================
// INIT
// ============================================================
window.addEventListener('DOMContentLoaded',()=>{
  initSectionRelations();
  setTimeout(animCounters,300);
  initCharts();
  renderEmployer();
  filterCode();
  doFilter();
  filterForms();
  renderTimeline();
  
  // Event Delegation for Clickable Pills in Code Sections table
  document.addEventListener('click', function(e) {
    if (e.target.matches('.sec-pill.clickable')) {
      e.stopPropagation();
      const type = e.target.dataset.type;
      const id = e.target.dataset.id;
      openDetailModal(type, id);
    }
  });
});v