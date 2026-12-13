import{r as f,R as e}from"./iframe-V2kFFY6J.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Di_g4gIS.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C0pZPWvV.js";import{C as k}from"./ComposedChart-AIvyRZmQ.js";import{X as K}from"./XAxis-Dopdff5G.js";import{L as v}from"./Legend-BNOVAmLQ.js";import{B as a}from"./Bar-CbPHGSXJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./Label-C1xJXven.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./axisSelectors-CTsOTVr5.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./Layer-Cxat3rQz.js";import"./types-DT1Bsrs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./RechartsWrapper-DOxC-wDd.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D5rS-iYb.js";import"./Rectangle-Cs7iQGD-.js";import"./useAnimationId-Cawc8enT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BnSW_een.js";import"./tooltipContext-CQM7j_0u.js";import"./ErrorBarContext-D2mFETLZ.js";import"./activeStyles-B4k0x5_V.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./getZIndexFromUnknown-CBoFLHmL.js";import"./useEffectiveDataKey-CHdlngOR.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
