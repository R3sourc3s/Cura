import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import {
  Pill, ClipboardList, Users, ShieldCheck, AlertTriangle, FileText, Map,
  HandHelping, Activity, Calendar, GraduationCap, Clock, Wrench, UserCheck,
  FolderOpen, Music, Salad, Lock, Package, UserPlus, CalendarOff, CheckSquare,
  MessageSquare, CreditCard, Stethoscope, Heart, Star,
} from "lucide-react";

const modules = [
  { icon: Pill,          title: "Medications / eMAR",   desc: "Full electronic medicines administration record with barcode verification and pharmacy sync." },
  { icon: ClipboardList, title: "Care Plans",            desc: "Person-centred, risk-aware care plans that update automatically as resident needs change." },
  { icon: Users,         title: "Staff & HR",            desc: "Employee records, contracts, DBS tracking, appraisals and disciplinary management in one place." },
  { icon: ShieldCheck,   title: "Compliance",            desc: "Real-time CQC compliance dashboard with automated audit trails and evidence collection." },
  { icon: AlertTriangle, title: "Incidents",             desc: "Log, investigate and report incidents with root-cause analysis and RIDDOR integration." },
  { icon: FileText,      title: "Care Notes",            desc: "Quick-entry shift notes, voice-to-text support, and automatic linking to care plans." },
  { icon: Map,           title: "Body Map",              desc: "Interactive visual body map for wound, pressure area, and skin integrity monitoring." },
  { icon: HandHelping,   title: "Handover",              desc: "Structured digital handover summaries that ensure nothing falls through the cracks between shifts." },
  { icon: Activity,      title: "Vitals",                desc: "Track blood pressure, weight, temperature, oxygen saturation and more with trend alerts." },
  { icon: Calendar,      title: "Appointments",          desc: "Book, track and document resident appointments across GP, hospital and allied health services." },
  { icon: GraduationCap, title: "Training",              desc: "Mandatory training matrix with automated reminders, e-learning integration and cert storage." },
  { icon: Clock,         title: "Rota",                  desc: "Drag-and-drop rota builder with skills-matching, minimum staffing rules and agency escalation." },
  { icon: Wrench,        title: "Maintenance",           desc: "Raise, assign and track maintenance jobs with priority levels and contractor access." },
  { icon: UserCheck,     title: "Visitors",              desc: "Digital visitor sign-in with photo ID capture, health screening and pre-registration." },
  { icon: FolderOpen,    title: "Documents",             desc: "Secure document library with version control, access permissions and e-signature support." },
  { icon: Music,         title: "Activities",            desc: "Plan, record and evidence resident activities for meaningful engagement and wellbeing reports." },
  { icon: Salad,         title: "Nutrition",             desc: "Dietary profiles, MUST screening, mealtime monitoring and fluid balance tracking." },
  { icon: Lock,          title: "Safeguarding",          desc: "Structured safeguarding workflows compliant with Care Act 2014 and local authority requirements." },
  { icon: Package,       title: "Pharmacy",              desc: "Direct integration with Lloyds, Boots and Well Pharmacy for seamless medication ordering and delivery tracking." },
  { icon: UserPlus,      title: "Recruitment",           desc: "End-to-end applicant tracking, interview scheduling, reference checking and onboarding automation." },
  { icon: CalendarOff,   title: "Leave Management",      desc: "Holiday requests, sickness tracking, Bradford Factor scoring and absence pattern analysis." },
  { icon: CheckSquare,   title: "Task Management",       desc: "Shift task boards, repeating task templates, delegation and completion audit trails." },
  { icon: MessageSquare, title: "Enquiries",             desc: "Capture and nurture bed enquiries with lead scoring, viewing management and conversion reporting." },
  { icon: CreditCard,    title: "Billing",               desc: "Automated fee collection, invoice generation, council invoicing and occupancy reporting." },
  { icon: Stethoscope,   title: "GP Integration",        desc: "Two-way data exchange with EMIS, SystmOne and Vision to eliminate duplicate data entry." },
  { icon: Heart,         title: "Family Portal",         desc: "Secure portal for families to view care updates, photos, activity logs and invoices." },
  { icon: Star,          title: "Skills Matrix",         desc: "Visual competency mapping across all staff roles with gap analysis and development planning." },
];

export default function FeaturesPage() {
  return (
    <SiteShell>

      <PageHero
        eyebrow="30+ Modules Included"
        title={<>Everything your <em className="italic" style={{ color: "var(--teal)" }}>care home needs</em></>}
        lead={<>One platform. 30+ modules. Zero compromise. Built for the realities of UK care — from CQC inspections to midnight medication rounds.</>}
        align="center"
      />

      

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="lp-card rounded-2xl p-6 flex gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: i % 2 === 0 ? "rgba(13, 148, 136,0.1)" : "rgba(13, 148, 136,0.1)", border: i % 2 === 0 ? "1px solid rgba(13, 148, 136,0.2)" : "1px solid rgba(13, 148, 136,0.2)" }}>
                  <Icon size={18} style={{ color: i % 2 === 0 ? "#0d9488" : "#0d9488" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)" }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
