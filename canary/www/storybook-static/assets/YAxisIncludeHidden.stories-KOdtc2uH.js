import{r as f,R as e}from"./iframe-I8fkpKbX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CwQTXpeQ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C-u94gFA.js";import{C as k}from"./ComposedChart-CglqU132.js";import{X as K}from"./XAxis-C6NimgqD.js";import{L as v}from"./Legend-BpAX4txq.js";import{B as a}from"./Bar-CEnaPjN9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./Label-DUYWj7zP.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DChY-Rls.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./axisSelectors-3h8zR9uM.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./types-Cwxdyzja.js";import"./getTicks-CIQjGywX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BqWECgna.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./Rectangle-vbTNFSJH.js";import"./useAnimationId-l3Ct9kSz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./tooltipContext-ORQO-U-Z.js";import"./ErrorBarContext-BLjNS19o.js";import"./activeRowSelectors-BbUsj42t.js";import"./activeStyles-D2q3LgWD.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./getZIndexFromUnknown-CB3qI3z0.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./combineBarPosition-BUAvNC2m.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
