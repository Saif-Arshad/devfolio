/**
 * Site-wide icon set: Phosphor (via react-icons/pi).
 *
 * One place controls the look of every UI icon on the site.
 * - Directional / control glyphs (arrows, carets, close, menu, search) use the Bold weight
 *   so they read crisply at small sizes.
 * - Feature / illustrative icons use the Duotone weight for a richer, premium feel.
 *
 * Export names mirror the previous lucide-react names so call sites stay unchanged.
 * Brand logos for the tech stack (Simple Icons) are intentionally not routed through here.
 */
import type { IconType } from "react-icons";

export type Icon = IconType;

export {
    // Directional & controls (Bold)
    PiArrowUpRightBold as ArrowUpRight,
    PiArrowRightBold as ArrowRight,
    PiArrowRightBold as ArrowRightIcon,
    PiArrowLeftBold as ArrowLeft,
    PiArrowUpBold as ArrowUp,
    PiCaretLeftBold as ChevronLeftIcon,
    PiCaretRightBold as ChevronRightIcon,
    PiCaretRightBold as ChevronRight,
    PiCaretDownBold as ChevronDown,
    PiXBold as X,
    PiXBold as XIcon,
    PiListBold as Menu,
    PiMagnifyingGlassBold as Search,

    // Actions (Duotone)
    PiArrowCircleUpRightDuotone as CircleArrowOutUpRight,
    PiArrowCircleUpRightDuotone as CircleArrowOutUpRightIcon,
    PiPencilSimpleLineDuotone as Edit3,
    PiTrashDuotone as TrashIcon,
    PiTrashDuotone as Trash,
    PiPushPinDuotone as PinIcon,
    PiPaperPlaneTiltDuotone as Send,
    PiSignOutDuotone as LogOut,

    // Navigation & content (Duotone)
    PiHouseDuotone as Home,
    PiUserListDuotone as FileUser,
    PiUserCircleDuotone as UserRound,
    PiUserDuotone as User,
    PiNotePencilDuotone as NotebookPen,
    PiBriefcaseDuotone as Briefcase,
    PiBriefcaseDuotone as BriefcaseBusiness,
    PiBriefcaseDuotone as BriefcaseBusinessIcon,
    PiTimerDuotone as TimerIcon,
    PiGraduationCapDuotone as GraduationCap,
    PiMapPinDuotone as MapPin,
    PiEnvelopeSimpleDuotone as Mail,
    PiPhoneDuotone as Phone,
    PiCheckCircleDuotone as CheckCircle,

    // Services & principles (Duotone)
    PiCodeDuotone as Code2,
    PiChatsCircleDuotone as MessagesSquare,
    PiRepeatDuotone as Repeat,
    PiUsersThreeDuotone as Users,
    PiRobotDuotone as Bot,
    PiGlobeHemisphereWestDuotone as Globe,
    PiStackDuotone as Layers,
    PiHardDrivesDuotone as Server,
    PiDeviceMobileDuotone as Smartphone,
    PiDatabaseDuotone as Database,
    PiPaletteDuotone as Palette,
    PiHandshakeDuotone as Handshake,
    PiLightningDuotone as Zap,
    PiTrendUpDuotone as TrendingUp,
    PiBrainDuotone as Brain,
    PiChatCenteredTextDuotone as MessageCode,
    PiPlugsConnectedDuotone as PlugConnected,
    PiSparkleDuotone as Sparkles,
    PiVectorThreeDuotone as VectorTriangle,
    PiFileMagnifyingGlassDuotone as DatabaseSearch,

    // Social (Duotone)
    PiGithubLogoDuotone as Github,
    PiLinkedinLogoDuotone as Linkedin,
    PiFacebookLogoDuotone as Facebook,
    PiWhatsappLogoDuotone as Whatsapp,
} from "react-icons/pi";
