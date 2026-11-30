import React from "react";
import { Pressable, Text, View } from "react-native";
import {
  BarChart2,
  Bus,
  Car,
  CircleCheck,
  Cpu,
  Heart,
  Landmark,
  Leaf,
  School,
  ShieldCheck,
  Stethoscope,
  Tag,
  Timer,
  UtensilsCrossed,
  Wallet,
  Brain,
  BookUser,
  Ban,
  CreditCard,
  Briefcase,
} from "lucide-react-native";
// @rodrigoSandler — BACKEND: alinhar props/campos com o contrato da API; mover tipos `Law` para fora de mocks.
import { Law, LawExtraSection } from "@/utils/mocks/laws";

type LawCompactCardProps = {
  law: Law;
  onPress?: () => void;
};

type LawExpandedCardProps = {
  law: Law;
};

// Cores por tag de exibição (campo `law.tag`)
// Cada entrada define o fundo da pill e a cor do texto/dot
const TAG_COLORS: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  // Azul — padrão / direitos fundamentais
  "direito fundamental": { bg: "#EEF7FF", text: "#004B76", dot: "#005B87" },
  "vida e dignidade": { bg: "#EEF7FF", text: "#004B76", dot: "#005B87" },
  "anti-discriminação": { bg: "#EEF7FF", text: "#004B76", dot: "#005B87" },

  // Verde-azulado — saúde / SUS
  "saúde pelo SUS": { bg: "#E6F6F2", text: "#0A6B55", dot: "#0D8A6E" },
  "diagnóstico tardio": { bg: "#E6F6F2", text: "#0A6B55", dot: "#0D8A6E" },
  "nutrição e saúde": { bg: "#E6F6F2", text: "#0A6B55", dot: "#0D8A6E" },
  "plano de saúde": { bg: "#E6F6F2", text: "#0A6B55", dot: "#0D8A6E" },
  "dados oficiais": { bg: "#E6F6F2", text: "#0A6B55", dot: "#0D8A6E" },

  // Amarelo-mel — escola / educação
  "educação inclusiva": { bg: "#FEF9E7", text: "#7D5A00", dot: "#C49000" },
  "acompanhante escolar": { bg: "#FEF9E7", text: "#7D5A00", dot: "#C49000" },
  "matrícula garantida": { bg: "#FEF9E7", text: "#7D5A00", dot: "#C49000" },

  // Rosa — identificação / carteirinha
  "CIPTEA": { bg: "#FDF0F5", text: "#8B2252", dot: "#B83A72" },
  "deficiência oculta": { bg: "#FDF0F5", text: "#8B2252", dot: "#B83A72" },

  // Roxo — benefícios / prioridade
  "fila prioritária": { bg: "#F3F0FC", text: "#4A2D8F", dot: "#6B47C4" },
  "BPC / LOAS": { bg: "#F3F0FC", text: "#4A2D8F", dot: "#6B47C4" },
  "passe livre": { bg: "#F3F0FC", text: "#4A2D8F", dot: "#6B47C4" },
  "meia-entrada": { bg: "#F3F0FC", text: "#4A2D8F", dot: "#6B47C4" },

  // Laranja — isenções / finanças
  "isenção de IPI": { bg: "#FEF3E7", text: "#7A3D00", dot: "#C46200" },

  // Cinza-azulado — trabalho
  "cotas de trabalho": { bg: "#EEF2F7", text: "#2D4A6A", dot: "#3D6494" },
  "horário especial": { bg: "#EEF2F7", text: "#2D4A6A", dot: "#3D6494" },

  // Azul-ardósia — acessibilidade / digital
  "acessibilidade": { bg: "#EDF2FB", text: "#1A3A6B", dot: "#2952A3" },
  "acessibilidade digital": { bg: "#EDF2FB", text: "#1A3A6B", dot: "#2952A3" },
};

const DEFAULT_TAG_COLOR = { bg: "#EEF7FF", text: "#004B76", dot: "#005B87" };

function getTagColor(tag: string) {
  return TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR;
}

function getLawIcon(iconKey?: Law["iconKey"]) {
  switch (iconKey) {
    case "heart":
      return Heart;
    case "health":
      return Stethoscope;
    case "school":
      return School;
    case "money":
      return Wallet;
    case "shield":
      return ShieldCheck;
    case "brain":
      return Brain;
    case "food":
      return UtensilsCrossed;
    case "teacher":
      return BookUser;
    case "block":
      return Ban;
    case "card":
      return CreditCard;
    case "sunflower":
      return Leaf;
    case "clock":
      return Timer;
    case "accessible":
      return Timer;
    case "digital":
      return Cpu;
    case "bus":
      return Bus;
    case "ticket":
      return Tag;
    case "car":
      return Car;
    case "work":
      return Briefcase;
    case "timer":
      return Timer;
    case "stethoscope":
      return Stethoscope;
    case "chart":
      return BarChart2;
    default:
      return ShieldCheck;
  }
}

function LawIcon({ law }: { law: Law }) {
  const Icon = getLawIcon(law.iconKey);
  const color = getTagColor(law.tag);

  return (
    <View className="h-[69px] w-[69px] items-center justify-center rounded-[13px]" style={{ backgroundColor: color.bg }}>
      <Icon size={34} color={color.text} strokeWidth={2.2} />
    </View>
  );
}

function LawTag({ law }: { law: Law }) {
  const color = getTagColor(law.tag);

  return (
    <View className="flex-row items-center justify-between gap-2">
      <View
        className="flex-row items-center gap-2 rounded-full px-3 py-2"
        style={{ backgroundColor: color.bg }}
      >
        <View
          className="h-[9px] w-[9px] rounded-full"
          style={{ backgroundColor: color.dot }}
        />

        <Text
          numberOfLines={1}
          className="max-w-[120px] font-poppins-semibold text-[14px]"
          style={{ color: color.text }}
        >
          {law.tag}
        </Text>
      </View>

      <Text
        numberOfLines={1}
        className="max-w-[100px] font-poppins-regular text-[13px] text-[#B8B8B8]"
      >
        Lei {law.numeroDaLei}
      </Text>
    </View>
  );
}

function LawCardHeader({ law }: { law: Law }) {
  return (
    <View className="flex-row gap-4">
      <LawIcon law={law} />

      <View className="flex-1 gap-3">
        <Text className="font-poppins-semibold text-[18px] leading-[25px] text-[#29243D]">
          {law.tituloCard ?? law.titulo}
        </Text>

        <LawTag law={law} />
      </View>
    </View>
  );
}

export function LawCompactCard({ law, onPress }: LawCompactCardProps) {
  const color = getTagColor(law.tag);

  return (
    <Pressable
      onPress={onPress}
      className="w-full rounded-[22px] border border-[#D9D8E0] bg-white p-5 shadow-sm"
    >
      <View className="flex-row gap-4">
        <LawIcon law={law} />

        <View className="flex-1 gap-3">
          <Text
            numberOfLines={3}
            className="font-poppins-semibold text-[18px] leading-[25px] text-[#29243D]"
          >
            {law.tituloCard ?? law.titulo}
          </Text>

          <Text
            numberOfLines={2}
            className="font-poppins-regular text-[16px] leading-[25px] text-[#A5A5A5]"
          >
            {law.descricaoCurta ?? law.descricao}
          </Text>

          <LawTag law={law} />
        </View>
      </View>
    </Pressable>
  );
}

function InfoBlock({ section }: { section: LawExtraSection }) {
  return (
    <View className="rounded-[16px] border border-[#D9D8E0] bg-white p-4 shadow-sm">
      <Text className="mb-4 font-poppins-semibold text-[15px] text-[#29243D]">
        {section.titulo}
      </Text>

      <View className="gap-3">
        {section.conteudo.map((item, index) => (
          <View key={index} className="flex-row gap-3">
            <Text className="font-poppins-semibold text-[15px] leading-[23px] text-[#005B87]">
              {index + 1}.
            </Text>
            <Text className="flex-1 font-poppins-regular text-[15px] leading-[23px] text-[#29243D]">
              {item}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function LawExpandedCard({ law }: LawExpandedCardProps) {
  return (
    <View className="gap-4">
      {/* Cabeçalho + descrição */}
      <View className="rounded-[16px] border border-[#D9D8E0] bg-white p-4 shadow-sm">
        <LawCardHeader law={law} />

        <View className="my-5 h-px w-full bg-[#E5E5E5]" />

        <Text className="font-poppins-regular text-[15px] leading-[23px] text-[#29243D]">
          {law.descricao}
        </Text>
      </View>

      {/* Checklist */}
      <View className="rounded-[16px] border border-[#D9D8E0] bg-white p-4 shadow-sm">
        <Text className="mb-4 font-poppins-semibold text-[15px] text-[#29243D]">
          O que a lei garante:
        </Text>

        <View className="gap-3">
          {law.checklists.map((item) => (
            <View key={item} className="flex-row gap-3">
              <View className="mt-[3px]">
                <CircleCheck size={15} color="#005B87" strokeWidth={2.2} />
              </View>

              <Text className="flex-1 font-poppins-regular text-[15px] leading-[22px] text-[#29243D]">
                {item}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* O que significa para o responsável */}
      {law.significadoParaResponsavel && (
        <InfoBlock
          section={{
            titulo: "O que significa para você como pai ou mãe?",
            conteudo: [law.significadoParaResponsavel],
          }}
        />
      )}

      {/* Seções extras (como solicitar, o que fazer, etc.) */}
      {law.secoesExtras?.map((section) => (
        <InfoBlock key={section.titulo} section={section} />
      ))}
    </View>
  );
}