import{r as f,R as e}from"./iframe-CvDmBHyS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CaOcjhbR.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CUQROCRO.js";import{C as k}from"./ComposedChart-CV5rhHnj.js";import{X as K}from"./XAxis-Be10NOs0.js";import{L as v}from"./Legend-DRVxVoD6.js";import{B as a}from"./Bar-CNfgiDob.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./Label-Bp-jcNo6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./axisSelectors-i7XtUELk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DuEiJkeh.js";import"./tags-1ets24TJ.js";import"./Layer-DxSk2YT6.js";import"./types-eIKn5izM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-CHIvkbRl.js";import"./index-DnnjE1PB.js";import"./RechartsWrapper-Co3BMENt.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./Symbols-Dop2ST4v.js";import"./symbol-C0QGCuyQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D9x6SlPw.js";import"./Rectangle-DhsuLkIi.js";import"./useAnimationId-DEVIVhdk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnFiyyLO.js";import"./tooltipContext-DgExDefK.js";import"./ErrorBarContext-CZy7sNHo.js";import"./activeStyles-Cam-BC7k.js";import"./SetGraphicalItem-_jlYFZ8S.js";import"./getZIndexFromUnknown-C3r_7Sz1.js";import"./useEffectiveDataKey-DeIzS53J.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
