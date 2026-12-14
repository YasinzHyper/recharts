import{R as e}from"./iframe-CvDmBHyS.js";import{R as s}from"./zIndexSlice-CUQROCRO.js";import{C as p}from"./ComposedChart-CV5rhHnj.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-7qF4hcIQ.js";import{X as d}from"./XAxis-Be10NOs0.js";import{Y as l}from"./YAxis-CaOcjhbR.js";import{R as h}from"./ReferenceArea-D2nMRQiJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./RechartsWrapper-Co3BMENt.js";import"./axisSelectors-i7XtUELk.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHIvkbRl.js";import"./index-DnnjE1PB.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./CartesianAxis-DuEiJkeh.js";import"./tags-1ets24TJ.js";import"./Layer-DxSk2YT6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./Label-Bp-jcNo6.js";import"./types-eIKn5izM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-DhsuLkIi.js";import"./useAnimationId-DEVIVhdk.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
