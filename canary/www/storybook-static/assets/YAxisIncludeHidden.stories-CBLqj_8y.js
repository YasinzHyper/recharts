import{r as f,R as e}from"./iframe-BIHmtA2N.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Cbgo2Ajj.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C0ES_mdy.js";import{C as k}from"./ComposedChart-BGFgud_s.js";import{X as K}from"./XAxis-CkbiAnCJ.js";import{L as v}from"./Legend-DRpko9ov.js";import{B as a}from"./Bar-Cf2oLbgm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./Label-CUzYTQzY.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DfOtQy29.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./axisSelectors-DEMGcOml.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./Layer-BHn-6brr.js";import"./types-C2Obrqh6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./RechartsWrapper-DHbSedXi.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DRCJciFj.js";import"./Rectangle-B4kXMmAI.js";import"./useAnimationId-DLrVHNib.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./tooltipContext-D6J8pdd-.js";import"./ErrorBarContext-CPJZs7x0.js";import"./activeStyles-CD9JS1JT.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./getZIndexFromUnknown-Bv1A3tSk.js";import"./useEffectiveDataKey-DqVRdfS8.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
