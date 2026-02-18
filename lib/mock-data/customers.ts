export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: "free" | "starter" | "pro" | "enterprise";
  mrr: number;
  status: "active" | "churned" | "trial";
  joinedAt: string;
  lastActive: string;
};

export const customers: Customer[] = [
  { id: "c001", name: "Sarah Chen", email: "sarah.chen@nexaflow.io", company: "NexaFlow", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-03-15", lastActive: "2025-02-17" },
  { id: "c002", name: "Marcus Rivera", email: "m.rivera@stackpilot.com", company: "StackPilot", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2024-01-08", lastActive: "2025-02-18" },
  { id: "c003", name: "Emily Watson", email: "emily@brightloop.dev", company: "BrightLoop", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-06-22", lastActive: "2025-02-14" },
  { id: "c004", name: "Daniel Kim", email: "dkim@cloudraft.io", company: "CloudRaft", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-02-11", lastActive: "2025-02-16" },
  { id: "c005", name: "Priya Sharma", email: "priya.s@quantumleap.ai", company: "QuantumLeap AI", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-11-30", lastActive: "2025-02-18" },
  { id: "c006", name: "James O'Brien", email: "james@swiftbuild.co", company: "SwiftBuild", plan: "free", mrr: 0, status: "trial", joinedAt: "2025-02-01", lastActive: "2025-02-17" },
  { id: "c007", name: "Natalie Cruz", email: "ncruz@pixelwave.design", company: "PixelWave", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-05-18", lastActive: "2025-02-12" },
  { id: "c008", name: "Liam Thompson", email: "liam.t@databridge.tech", company: "DataBridge", plan: "pro", mrr: 99, status: "churned", joinedAt: "2024-04-03", lastActive: "2025-01-15" },
  { id: "c009", name: "Aisha Patel", email: "aisha@helixsync.com", company: "HelixSync", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-09-14", lastActive: "2025-02-18" },
  { id: "c010", name: "Carlos Mendez", email: "carlos@orbitai.io", company: "OrbitAI", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-07-29", lastActive: "2025-02-15" },
  { id: "c011", name: "Sophie Laurent", email: "sophie.l@veloframe.eu", company: "VeloFrame", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-08-05", lastActive: "2025-02-10" },
  { id: "c012", name: "Owen Park", email: "o.park@codestack.io", company: "CodeStack", plan: "free", mrr: 0, status: "trial", joinedAt: "2025-01-28", lastActive: "2025-02-16" },
  { id: "c013", name: "Hannah Foster", email: "hfoster@streamnode.net", company: "StreamNode", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-03-22", lastActive: "2025-02-17" },
  { id: "c014", name: "Elijah Brooks", email: "elijah@pulseanalytics.io", company: "PulseAnalytics", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-12-07", lastActive: "2025-02-18" },
  { id: "c015", name: "Mia Johnson", email: "mia.j@launchpad.dev", company: "Launchpad Dev", plan: "starter", mrr: 49, status: "churned", joinedAt: "2024-09-11", lastActive: "2025-01-30" },
  { id: "c016", name: "Noah Williams", email: "n.williams@gridware.io", company: "GridWare", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-01-25", lastActive: "2025-02-13" },
  { id: "c017", name: "Isabella Scott", email: "iscott@vaultnet.com", company: "VaultNet", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-10-19", lastActive: "2025-02-18" },
  { id: "c018", name: "Ethan Adams", email: "ethan.a@sprinthub.dev", company: "SprintHub", plan: "free", mrr: 0, status: "active", joinedAt: "2025-02-08", lastActive: "2025-02-15" },
  { id: "c019", name: "Olivia Harris", email: "olivia@cloudmesh.io", company: "CloudMesh", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-06-15", lastActive: "2025-02-11" },
  { id: "c020", name: "Alexander Lee", email: "alex.lee@driftboard.io", company: "DriftBoard", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-04-18", lastActive: "2025-02-17" },
  { id: "c021", name: "Zoe Martinez", email: "z.martinez@luminary.app", company: "Luminary", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-08-23", lastActive: "2025-02-18" },
  { id: "c022", name: "Lucas Anderson", email: "lucas@vennbase.com", company: "VennBase", plan: "starter", mrr: 49, status: "trial", joinedAt: "2025-02-10", lastActive: "2025-02-17" },
  { id: "c023", name: "Ava Wilson", email: "ava.w@flowcraft.io", company: "FlowCraft", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-05-30", lastActive: "2025-02-14" },
  { id: "c024", name: "Logan Taylor", email: "l.taylor@syncedge.net", company: "SyncEdge", plan: "enterprise", mrr: 249, status: "churned", joinedAt: "2024-02-14", lastActive: "2025-01-20" },
  { id: "c025", name: "Chloe Moore", email: "chloe@arclight.io", company: "ArcLight", plan: "free", mrr: 0, status: "active", joinedAt: "2025-01-15", lastActive: "2025-02-16" },
  { id: "c026", name: "Mason Jackson", email: "mason@trovedata.ai", company: "TroveData", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-07-07", lastActive: "2025-02-17" },
  { id: "c027", name: "Grace White", email: "g.white@nodeshift.io", company: "NodeShift", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-09-28", lastActive: "2025-02-09" },
  { id: "c028", name: "Jackson Brown", email: "j.brown@echoframe.dev", company: "EchoFrame", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-11-05", lastActive: "2025-02-18" },
  { id: "c029", name: "Lily Davis", email: "lily@signalpost.io", company: "SignalPost", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-03-08", lastActive: "2025-02-15" },
  { id: "c030", name: "Sebastian Clark", email: "seb.c@nexbridge.tech", company: "NexBridge", plan: "free", mrr: 0, status: "trial", joinedAt: "2025-02-05", lastActive: "2025-02-17" },
  { id: "c031", name: "Amelia Rodriguez", email: "amelia@sparklane.io", company: "SparkLane", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-10-14", lastActive: "2025-02-12" },
  { id: "c032", name: "Wyatt Lewis", email: "w.lewis@pivotal.dev", company: "Pivotal Dev", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-06-02", lastActive: "2025-02-16" },
  { id: "c033", name: "Charlotte Robinson", email: "char@loopline.io", company: "LoopLine", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-07-29", lastActive: "2025-02-18" },
  { id: "c034", name: "Henry Walker", email: "henry.w@stackblast.com", company: "StackBlast", plan: "starter", mrr: 49, status: "churned", joinedAt: "2024-08-19", lastActive: "2025-01-28" },
  { id: "c035", name: "Ella Hall", email: "ella@coreshift.io", company: "CoreShift", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-04-25", lastActive: "2025-02-13" },
  { id: "c036", name: "Jack Young", email: "jack@vertexops.io", company: "VertexOps", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-10-01", lastActive: "2025-02-18" },
  { id: "c037", name: "Scarlett Allen", email: "scarlett.a@patchwork.dev", company: "PatchWork", plan: "free", mrr: 0, status: "active", joinedAt: "2025-01-22", lastActive: "2025-02-14" },
  { id: "c038", name: "Ryan King", email: "r.king@flashwire.io", company: "FlashWire", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-11-08", lastActive: "2025-02-10" },
  { id: "c039", name: "Victoria Wright", email: "vwright@mosaic.tech", company: "Mosaic Tech", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-05-11", lastActive: "2025-02-17" },
  { id: "c040", name: "Dylan Scott", email: "dylan@cadenceai.io", company: "CadenceAI", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-12-22", lastActive: "2025-02-18" },
  { id: "c041", name: "Aurora Green", email: "aurora@jumpcloud.dev", company: "JumpCloud", plan: "starter", mrr: 49, status: "trial", joinedAt: "2025-02-12", lastActive: "2025-02-17" },
  { id: "c042", name: "Nathan Baker", email: "n.baker@zenithio.com", company: "ZenithIO", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-07-16", lastActive: "2025-02-15" },
  { id: "c043", name: "Penelope Carter", email: "pen.c@solarpeak.io", company: "SolarPeak", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-09-08", lastActive: "2025-02-18" },
  { id: "c044", name: "Grayson Mitchell", email: "gray@torquelabs.io", company: "TorqueLabs", plan: "free", mrr: 0, status: "active", joinedAt: "2025-01-05", lastActive: "2025-02-11" },
  { id: "c045", name: "Riley Perez", email: "riley@boltpath.dev", company: "BoltPath", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-10-29", lastActive: "2025-02-09" },
  { id: "c046", name: "Zoey Roberts", email: "z.roberts@apexstream.io", company: "ApexStream", plan: "pro", mrr: 99, status: "churned", joinedAt: "2024-04-07", lastActive: "2025-01-10" },
  { id: "c047", name: "Aaron Turner", email: "aaron.t@gridshift.net", company: "GridShift", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-11-18", lastActive: "2025-02-18" },
  { id: "c048", name: "Stella Phillips", email: "stella@wavecrest.io", company: "WaveCrest", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-09-03", lastActive: "2025-02-13" },
  { id: "c049", name: "Caleb Campbell", email: "caleb@nexuscape.io", company: "NexuScape", plan: "pro", mrr: 99, status: "active", joinedAt: "2024-06-27", lastActive: "2025-02-16" },
  { id: "c050", name: "Hazel Evans", email: "hazel@fluxcore.dev", company: "FluxCore", plan: "enterprise", mrr: 249, status: "active", joinedAt: "2023-08-12", lastActive: "2025-02-18" },
  { id: "c051", name: "Levi Collins", email: "levi@clearnode.io", company: "ClearNode", plan: "free", mrr: 0, status: "trial", joinedAt: "2025-02-14", lastActive: "2025-02-17" },
  { id: "c052", name: "Nora Stewart", email: "nora.s@pivotware.io", company: "PivotWare", plan: "starter", mrr: 49, status: "active", joinedAt: "2024-12-01", lastActive: "2025-02-12" },
];
